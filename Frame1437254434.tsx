import svgPaths from "./svg-6xoult200h";
import imgLoader from "figma:asset/a796e0703d25e2a6fe22702f39ce91eb3daf1f77.png";

function Component1() {
  return (
    <div className="relative shrink-0 size-[177px]" data-name="Component 1">
      <div className="absolute left-0 size-[177px] top-0" data-name="loader">
        <img alt="" className="block max-w-none size-full" height="177" src={imgLoader} width="177" />
      </div>
    </div>
  );
}

function Frame1171279419() {
  return (
    <div className="content-stretch flex flex-col gap-[17px] items-center relative shrink-0 text-nowrap">
      <p className="font-['Manrope:ExtraBold',_sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[24px] text-black whitespace-pre">Data Agents are Running</p>
      <div className="font-['Manrope:SemiBold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#686d77] text-[18px] text-center whitespace-pre">
        <p className="mb-0">{`This may take up to 5 minutes. Please wait while we gather comprehensive `}</p>
        <p>business Information.</p>
      </div>
    </div>
  );
}

function Frame1437254352() {
  return (
    <div className="content-stretch flex gap-[12px] items-start leading-[0] relative shrink-0 text-[#353535] w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center min-h-px min-w-px relative shrink-0 text-[15px]">
        <p className="leading-[20px]">Processing Progress</p>
      </div>
      <div className="flex flex-col font-['DM_Sans:Medium',_sans-serif] font-medium justify-center relative shrink-0 text-[18px] text-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        <p className="leading-[20px] whitespace-pre">20%</p>
      </div>
    </div>
  );
}

function ProgressBar() {
  return (
    <div className="h-[6px] relative rounded-[8px] shrink-0 w-full" data-name="Progress bar">
      <div className="absolute bg-zinc-100 h-[6px] left-0 right-0 rounded-[4px] top-0" data-name="Background" />
      <div className="absolute bg-[#1870d7] h-[6px] left-0 right-[79.85%] rounded-[4px] top-0" data-name="Progress" />
    </div>
  );
}

function Frame1437254353() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Frame1437254352 />
      <ProgressBar />
    </div>
  );
}

function Frame1000002293() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center relative shrink-0">
      <Component1 />
      <Frame1171279419 />
      <Frame1437254353 />
    </div>
  );
}

function AllClientsFeedbacksViewFeedback() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[20px] h-[694px] items-center justify-center overflow-clip pb-[30px] pt-[20px] px-[20px] relative rounded-[16px] shrink-0 w-[819px]" data-name="All clients- Feedbacks - View Feedback">
      <Frame1000002293 />
    </div>
  );
}

function Frame1437254356() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start leading-[normal] relative shrink-0 text-nowrap whitespace-pre">
      <p className="font-['Manrope:ExtraBold',_sans-serif] font-extrabold relative shrink-0 text-[22px] text-black">Report Sections</p>
      <p className="font-['Manrope:SemiBold',_sans-serif] font-semibold relative shrink-0 text-[#686d77] text-[16px]">Track progress of each sections</p>
    </div>
  );
}

function LoadingCircle() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle />
    </div>
  );
}

function Frame1437254357() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">Company Details</p>
      </div>
      <LoadingIndicatorItemCore />
    </div>
  );
}

function ProgressBar1() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254357 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle1 />
    </div>
  );
}

function Frame1437254358() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">Subsidiary and Legal Entity</p>
      </div>
      <LoadingIndicatorItemCore1 />
    </div>
  );
}

function ProgressBar2() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254358 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle2() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle2 />
    </div>
  );
}

function Frame1437254359() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">Share Capital Overview</p>
      </div>
      <LoadingIndicatorItemCore2 />
    </div>
  );
}

function ProgressBar3() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254359 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle3() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle3 />
    </div>
  );
}

function Frame1437254360() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">{`Management & Directorship Structure`}</p>
      </div>
      <LoadingIndicatorItemCore3 />
    </div>
  );
}

function ProgressBar4() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254360 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle4() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle4 />
    </div>
  );
}

function Frame1437254361() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">{`Historical Name and Registered Address `}</p>
      </div>
      <LoadingIndicatorItemCore4 />
    </div>
  );
}

function ProgressBar5() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254361 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle5() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle5 />
    </div>
  );
}

function Frame1437254362() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">Charges and Mortages</p>
      </div>
      <LoadingIndicatorItemCore5 />
    </div>
  );
}

function ProgressBar6() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254362 />
        </div>
      </div>
    </div>
  );
}

function LoadingCircle6() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Loading circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Loading circle">
          <path d={svgPaths.p2095c930} id="Background" stroke="var(--stroke-0, #A9C7FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pf9ad780} id="Line" stroke="var(--stroke-0, #0E55D1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function LoadingIndicatorItemCore6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center opacity-0 relative shrink-0" data-name="Loading indicator item core">
      <LoadingCircle6 />
    </div>
  );
}

function Frame1437254363() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Plus_Jakarta_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353535] text-[16px]">
        <p className="leading-[20px]">UBO Details</p>
      </div>
      <LoadingIndicatorItemCore6 />
    </div>
  );
}

function ProgressBar7() {
  return (
    <div className="bg-gray-50 relative rounded-[10px] shrink-0 w-full" data-name="Progress bar">
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center p-[16px] relative w-full">
          <Frame1437254363 />
        </div>
      </div>
    </div>
  );
}

function Frame1437254354() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[20px] grow items-start min-h-px min-w-px relative shrink-0">
      <ProgressBar1 />
      <ProgressBar2 />
      <ProgressBar3 />
      <ProgressBar4 />
      <ProgressBar5 />
      <ProgressBar6 />
      <ProgressBar7 />
    </div>
  );
}

function Frame1437254317() {
  return (
    <div className="bg-[#eff4f7] overflow-clip relative rounded-[40px] self-stretch shrink-0 w-[6px]">
      <div className="absolute bg-[#0f3963] h-[87px] left-0 rounded-[31px] top-0 w-[6px]" />
    </div>
  );
}

function Frame1437254355() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
      <Frame1437254354 />
      <Frame1437254317 />
    </div>
  );
}

function AllClientsFeedbacksViewFeedback1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[20px] items-start overflow-clip pb-[30px] pt-[20px] px-[20px] relative rounded-[16px] shrink-0 w-[510px]" data-name="All clients- Feedbacks - View Feedback">
      <Frame1437254356 />
      <Frame1437254355 />
    </div>
  );
}

export default function Frame1437254434() {
  return (
    <div className="content-stretch flex items-end justify-between relative size-full">
      <AllClientsFeedbacksViewFeedback />
      <AllClientsFeedbacksViewFeedback1 />
    </div>
  );
}