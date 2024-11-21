import marqueImg from "@images/marque.png";
import Image from "next/image";
import virus from "@images/redefine-virus.png";
import barrierIcon from "@images/barrier.svg";
import banIcon from "@images/ban.svg";
import fairIcon from "@images/fair.svg";
import Marquee from "react-fast-marquee";

export default function RedefineSection() {
  const IDEA_CARDS = [
    {
      title: "INSTITUTIONAL BARRIERS",
      content:
        "Traditional academia's exclusive culture and rigid hierarchies stifle creativity and breakthrough discoveries",
      imgUrl: barrierIcon,
    },
    {
      title: "STAGNATION",
      content:
        "Scientific advancement has hit roadblocks due to limited resources and outdated infrastructure",
      imgUrl: banIcon,
    },
    {
      title: "UNFAIR COMPENSATION",
      content:
        "Researchers struggle to receive adequate compensation for their groundbreaking discoveries",
      imgUrl: fairIcon,
    },
  ];

  return (
    <section className="relative w-full max-w-[1440px] flex flex-col justify-start overflow-hidden">
      {/* marque */}
      <div className="w-full max-w-[1440px] overflow-hidden relative">
        <Marquee
          gradientWidth={200}
          autoFill={true}
          gradientColor="linear-gradient(270deg,#D3FF33_66.6%,#65CF21_105.1%)"
          className="relative z-50 text-white"
        >
          <div
            className="md:my-[60px] my-10 pr-[31px] 
        h-[76px] w-fit relative flex items-center gap-[31px]"
          >
            <div
              className="text-[rgba(247,253,253,0.20)] font-marbold tracking-[-1.12px]
          md:text-[48px] text-[32px] leading-[76px] md:tracking-[-1.68px]"
            >
              THE FUTURE OF DECENTRALIZED SCIENCE
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="45"
              height="44"
              viewBox="0 0 45 44"
              fill="none"
            >
              <path
                d="M40.1768 27.7319L42.3842 29.0064C43.0007 29.3624 43.212 30.1507 42.856 30.7673L40.2779 35.2327C39.9219 35.8493 39.1335 36.0606 38.5169 35.7045L36.3095 34.4301L26.3817 40.162V42.7109C26.3817 43.4228 25.8045 44 25.0926 44H19.9364C19.2245 44 18.6473 43.4228 18.6473 42.7109V40.162L8.71937 34.4301L6.51198 35.7045C5.89547 36.0605 5.10708 35.8493 4.75104 35.2327L2.17291 30.7673C1.81696 30.1507 2.02819 29.3624 2.64471 29.0064L4.8521 27.7319V16.2681L2.64471 14.9936C2.02819 14.6376 1.81696 13.8493 2.17291 13.2327L4.75104 8.76726C5.10699 8.15074 5.89538 7.93942 6.51198 8.29546L8.71937 9.56991L18.6473 3.83797V1.28906C18.6473 0.577156 19.2245 0 19.9364 0H25.0926C25.8045 0 26.3817 0.577156 26.3817 1.28906V3.83797L36.3096 9.56991L38.517 8.29546C39.1335 7.93951 39.9219 8.15074 40.2779 8.76726L42.8561 13.2327C43.212 13.8493 43.0008 14.6376 42.3843 14.9936L40.1769 16.2681V27.7319H40.1768Z"
                fill="#80E142"
              />
              <path
                d="M19.5068 23.0742H20.3584C20.8597 23.0742 21.3197 23.363 21.5268 23.8196C22.0292 24.9279 23.1353 25.6523 24.3728 25.6523H25.9521C27.7291 25.6523 29.1748 27.098 29.1748 28.875C29.1748 30.652 27.7291 32.0977 25.9521 32.0977H19.5068C17.0191 32.0977 14.9951 30.0737 14.9951 27.5859C14.9951 25.0981 17.0191 23.0742 19.5068 23.0742ZM29.3896 12.7617C26.665 12.7617 24.4482 14.9784 24.4482 17.7031C24.4482 20.4279 26.665 22.6445 29.3896 22.6445C32.1143 22.6445 34.331 20.4279 34.331 17.7031C34.331 14.9784 32.1143 12.7617 29.3896 12.7617ZM35.4574 28.9272C35.9608 28.4237 35.9608 27.6076 35.4574 27.1042L33.7386 25.3854C33.2352 24.882 32.4191 24.882 31.9157 25.3854C31.4122 25.8888 31.4122 26.705 31.9157 27.2084L33.6344 28.9272C34.1377 29.4306 34.954 29.4306 35.4574 28.9272ZM11.3949 25.4897L13.1136 23.7709C13.6171 23.2675 13.6171 22.4513 13.1136 21.9479C12.6102 21.4445 11.7941 21.4445 11.2907 21.9479L9.5719 23.6667C9.06848 24.1701 9.06848 24.9862 9.5719 25.4897C10.0752 25.9931 10.8915 25.9931 11.3949 25.4897ZM15.6396 13.6211C13.8626 13.6211 12.4169 15.0668 12.4169 16.8438C12.4169 18.6207 13.8626 20.0664 15.6396 20.0664C17.4166 20.0664 18.8623 18.6207 18.8623 16.8438C18.8623 15.0668 17.4166 13.6211 15.6396 13.6211ZM24.663 9.96875C24.663 9.25684 24.0859 8.67969 23.374 8.67969H20.7959C20.0839 8.67969 19.5068 9.25684 19.5068 9.96875C19.5068 10.6807 20.0839 11.2578 20.7959 11.2578H23.374C24.0859 11.2578 24.663 10.6807 24.663 9.96875Z"
                fill="#163300"
              />
            </svg>
          </div>
        </Marquee>
      </div>

      {/* content */}
      <div
        className=" mx-4 md:mx-0
      md:mt-[111px] md:ml-[84px] md:w-[636px]"
      >
        <div
          className="text-[18px] leading-none font-semibold
        bg-[linear-gradient(270deg,#D3FF33_66.6%,#65CF21_105.1%)]
        bg-clip-text text-transparent
        "
        >
          Redefining Science for the Modern Age
        </div>
        <p
          className="mt-4 font-marbold uppercase text-[#F2FFE9] text-[32px] leading-[40px]
        md:leading-none -tracking-[0.8px]"
        >
          Science demands transformation
        </p>
        <p
          className=" mt-6 text-[16px] tracking-[-0.16px] 
        md:mt-10 md:text-[24px] font-semibold md:-tracking-[0.24px] text-[#798675]"
        >
          The current scientific ecosystem is becoming obsolete as we enter a
          new era of technological possibility.
        </p>
      </div>

      {/* decorator image */}
      <div
        className="w-full flex items-center 
      my-10 justify-center h-[247px] -ml-12
      md:my-0 md:ml-0 md:w-[785px] md:h-[760px] md:absolute md:top-[106px] md:right-[-50px] md:z-10
      "
      >
        <div
          className=" w-[350px] h-[350px] mt-[-50px]
        md:w-[785px] md:h-[760px] "
        >
          <Image src={virus} alt="virus" />
        </div>
      </div>

      {/* idea cards */}
      <div
        className="w-full mt-0 flex flex-col px-4
      md:mt-[86px] md:flex-row md:px-0 items-center justify-center gap-4 relative z-20"
      >
        {IDEA_CARDS.map((item, index) => (
          <div
            key={index}
            className=" px-6 py-10 rounded-2xl w-full
            md:w-[416px]
            border border-[rgba(255,255,255,0.10)]
            bg-[rgba(12,37,4,0.50)] backdrop-blur-[25px]
            "
          >
            {/* card logo */}
            <div className="size-16 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.12)] p-3 bg-[rgba(18,18,18,0.18)]">
              <Image src={item.imgUrl} alt="idea icon" width={32} height={32} />
            </div>

            {/* card title */}
            <h3 className="mt-6 text-primaryText text-[16px] font-semibold">
              {item.title}
            </h3>

            {/* card content */}
            <p className=" text-[#F7FDFD] text-[14px] font-medium -tracking-[0.21px] mt-3">
              {item.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
