import { Icon } from "@iconify/react/dist/iconify.js"
import banner_bg from "@/assets/images/backgrounds/zen_panel_banner_design.svg";
import Image from "next/image";
import { Button } from "../../ui/button";

const Banner = () => {
  return (
    <>
     <div className="rounded-2xl bg-primary p-6 flex items-center justify-between relative overflow-hidden">
        <div className="flex flex-col items-start gap-2">
            <p className="text-[13px] text-white/90">Total Revenue</p>
            <div className="flex items-center gap-2">
                <h4 className="text-3xl font-normal text-white">$250,000</h4>
                <div className="flex items-center gap-1 relative -bottom-1">
                    <p className="text-xs text-success">16.8%</p>
                    <Icon icon="heroicons:arrow-up-16-solid" width={14} height={14} className="text-success rotate-45" />
                </div>
            </div>
        </div>
        <div className="flex items-center gap-2 relative z-10">
          <Button variant="secondary" className="flex items-center gap-2 h-10 rounded-lg text-white" >
             <Icon icon="streamline:add-1-solid" width={12} height={12} />
             Add Class
          </Button>
          <Button variant="light" className="flex items-center gap-2 h-10 rounded-lg text-white" >
             <Icon icon="streamline-plump:file-report" width={14} height={14} className="shrink-0" />
              Generate Report
          </Button>
          <Button variant="light" className="flex items-center gap-2 h-10 !px-3 rounded-lg text-white" >
             <Icon icon="humbleicons:dots-vertical" width={18} height={18} className="shrink-0" />
          </Button>
        </div>
        <Image src={banner_bg} alt="image" className="absolute end-0 -top-5" />
     </div>   
    </>
  )
}

export default Banner
