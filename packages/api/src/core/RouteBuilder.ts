import { Router, Request, Response, RequestHandler } from "express";
import { HttpMethod } from "src/core/HttpMethod";
import { AuthUseCase } from "src/core/useCases/AuthUseCase.base";
import { FamilyUseCase } from "src/core/useCases/FamilyUseCase.base";
import { UseCase } from "src/core/UseCase.base";
import { authMiddleware } from "src/middlewares/auth.middleware";
import { userLimiter } from "src/middlewares/rateLimit.middleware";
import { requireFamily } from "src/middlewares/requireFamily.middleware";
import { requireFamilyOwner } from "src/middlewares/requireFamilyOwner.middleware";
import { validate } from "src/middlewares/validate.middleware";
import z from "zod";

type UseCaseFactory<TOptions, TResult> = () => UseCase<TOptions, TResult>;
type ResponseMapper<TResult> = (result: TResult, res: Response) => void;
type RouterMethod = `${HttpMethod}`;

function defaultResponseMapper<TResult>(result: TResult, res: Response): void {
  if (result === undefined || result === null) {
    res.status(204).send();
    return;
  }
  res.status(200).json(result);
}

/**
 * Routes declare their requirements:
 * - `AuthUseCase`   -> `auth: true`   -> `authMiddleware` sets `req.user`
 * - `FamilyUseCase` -> `family: true` -> `requireFamily` guarantees a family
 */
type RouteRequirements<TUseCase> = TUseCase extends FamilyUseCase<any, any>
  ? { auth: true; family: true }
  : TUseCase extends AuthUseCase<any, any>
    ? { auth: true }
    : { auth?: boolean; family?: boolean };

type RouteRequest<TParams, TBody, TQuery, TCookies> = Request<
  TParams,
  unknown,
  TBody,
  TQuery
> & { cookies: TCookies };

type MapRequirement<TOptions, TParams, TBody, TQuery, TCookies> = [
  TOptions,
] extends [void]
  ? { map?: (req: RouteRequest<TParams, TBody, TQuery, TCookies>) => TOptions }
  : { map: (req: RouteRequest<TParams, TBody, TQuery, TCookies>) => TOptions };

export interface RouteConfig {
  method: HttpMethod;
  path: string;
  auth?: boolean;
  family?: boolean;
  owner?: boolean;
  middlewares?: RequestHandler[];
  validators?: {
    body?: z.ZodTypeAny;
    params?: z.ZodTypeAny;
    query?: z.ZodTypeAny;
    cookies?: z.ZodTypeAny;
  };
  useCase: () => UseCase<unknown, unknown>;
  map?: (req: any) => unknown;
  respond?: (result: any, res: Response) => void;
}

export interface RouteDefinition<
  TOptions,
  TResult,
  TParams = unknown,
  TBody = unknown,
  TQuery = unknown,
  TCookies = unknown,
  TUseCase extends UseCase<TOptions, TResult> = UseCase<TOptions, TResult>,
> extends RouteConfig {
  validators?: {
    body?: z.ZodType<TBody, z.ZodTypeDef, unknown>;
    params?: z.ZodType<TParams, z.ZodTypeDef, unknown>;
    query?: z.ZodType<TQuery, z.ZodTypeDef, unknown>;
    cookies?: z.ZodType<TCookies, z.ZodTypeDef, unknown>;
  };
  useCase: () => TUseCase;
  map?: (
    req: RouteRequest<TParams, TBody, TQuery, TCookies>,
  ) => TOptions;
  respond?: ResponseMapper<TResult>;
}

export function defineRoute<
  TOptions,
  TResult,
  TParams = unknown,
  TBody = unknown,
  TQuery = unknown,
  TCookies = unknown,
  TUseCase extends UseCase<TOptions, TResult> = UseCase<TOptions, TResult>,
>(
  config: Omit<
    RouteDefinition<TOptions, TResult, TParams, TBody, TQuery, TCookies>,
    "useCase" | "map"
  > & {
    useCase: UseCaseFactory<TOptions, TResult> & (() => TUseCase);
  } & RouteRequirements<TUseCase> &
    MapRequirement<TOptions, TParams, TBody, TQuery, TCookies>,
): RouteDefinition<TOptions, TResult, TParams, TBody, TQuery, TCookies> {
  return config;
}

export function registerRoutes(router: Router, routes: RouteConfig[]): void {
  for (const config of routes) {
    const handlers: RequestHandler[] = [];
    const requiresFamily = Boolean(config.family || config.owner);

    const useCaseForGuard = config.useCase();
    if (useCaseForGuard instanceof FamilyUseCase && !config.family) {
      throw new Error(
        `Route "${config.method.toUpperCase()} ${config.path}" uses a FamilyUseCase but does not set "family: true".`,
      );
    }
    if (useCaseForGuard instanceof AuthUseCase && !config.auth) {
      throw new Error(
        `Route "${config.method.toUpperCase()} ${config.path}" uses an AuthUseCase but does not set "auth: true".`,
      );
    }

    // Per-user rate limit runs right after auth so req.user is available.
    if (config.auth) handlers.push(authMiddleware, userLimiter);
    if (requiresFamily) handlers.push(requireFamily);
    if (config.owner) handlers.push(requireFamilyOwner);
    if (config.middlewares) handlers.push(...config.middlewares);
    if (config.validators) handlers.push(validate(config.validators));

    const handler: RequestHandler = async (req, res, next) => {
      try {
        const useCase = config.useCase();

        if (useCase instanceof AuthUseCase) {
          useCase.setAuthUser(req.user);
        }

        const options = config.map?.(req);
        const result = await useCase.execute(options);

        const respond = config.respond ?? defaultResponseMapper;
        respond(result, res);
      } catch (err) {
        next(err);
      }
    };

    handlers.push(handler);
    router[config.method as RouterMethod](config.path, ...handlers);
  }
}
