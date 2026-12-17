/**
 * Decorative food collages for the coral side panel, positioned exactly as in
 * the design (absolute, square aspect, soft drop shadow).
 */
const imgClass =
  'absolute aspect-square [filter:drop-shadow(0_14px_14px_rgba(70,20,8,.34))]';

export function LoginArt() {
  return (
    <>
      <img
        src='/assets/food-bread.svg'
        alt=''
        className={`${imgClass} left-[22%] top-[26%] w-[74%] rotate-[28deg]`}
      />
      <img
        src='/assets/food-apple.svg'
        alt=''
        className={`${imgClass} -left-[14%] -top-[6%] w-1/2`}
      />
      <img
        src='/assets/food-citrus.svg'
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
        src='/assets/food-apple.svg'
        alt=''
        className={`${imgClass} left-[24%] -top-[8%] w-[72%] rotate-[14deg]`}
      />
      <img
        src='/assets/food-bread.svg'
        alt=''
        className={`${imgClass} -left-[12%] top-[44%] w-[62%] -rotate-[64deg]`}
      />
      <img
        src='/assets/food-citrus.svg'
        alt=''
        className={`${imgClass} -bottom-[4%] -right-[8%] w-[44%]`}
      />
    </>
  );
}
