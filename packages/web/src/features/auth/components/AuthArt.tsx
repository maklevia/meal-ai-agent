import { ASSETS } from 'src/lib/constants';

const imgClass =
  'absolute aspect-square [filter:drop-shadow(0_14px_14px_rgba(70,20,8,.34))]';

export function LoginArt() {
  return (
    <>
      <img
        src={ASSETS.foodBread}
        alt=''
        className={`${imgClass} left-[22%] top-[26%] w-[74%] rotate-[28deg]`}
      />
      <img
        src={ASSETS.foodApple}
        alt=''
        className={`${imgClass} -left-[14%] -top-[6%] w-1/2`}
      />
      <img
        src={ASSETS.foodCitrus}
        alt=''
        className={`${imgClass} -bottom-[9%] -left-[10%] w-[46%] -rotate-[20deg]`}
      />
    </>
  );
}

export function RegisterArt() {
  return (
    <>
      <img
        src={ASSETS.foodApple}
        alt=''
        className={`${imgClass} left-[24%] -top-[8%] w-[72%] rotate-[14deg]`}
      />
      <img
        src={ASSETS.foodBread}
        alt=''
        className={`${imgClass} -left-[12%] top-[44%] w-[62%] -rotate-[64deg]`}
      />
      <img
        src={ASSETS.foodCitrus}
        alt=''
        className={`${imgClass} -bottom-[4%] -right-[8%] w-[44%]`}
      />
    </>
  );
}
