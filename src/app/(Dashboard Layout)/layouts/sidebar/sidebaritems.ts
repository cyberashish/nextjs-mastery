
export interface SideSubItemType{
    id: string,
    icon: string,
    caption:string
    title: string,
    url: string,
    children?: any
}

interface SideItemType{
    id: string,
    caption:string
    offspring: any
}

const sidebarItems:SideItemType[] = [
    {
        id:"1",
        caption:"General",
        offspring:[
            // {
            //     id: "1",
            //     icon: "lucide-lab:home",
            //     title: "Home",
            //     children:[
            //         {
            //             id:"1",
            //             title:"Projects"
            //         },
            //         {
            //             id:"2",
            //             title:"Ecommerce"
            //         },
            //         {
            //             id:"3",
            //             title:"General"
            //         }
            //     ]
            // },
            {
                id: "2",
                icon: "streamline:dashboard-3-remix",
                title: "Weekly Snapshot",
                url: "/"
            },
            {
                id: "3",
                icon: "flowbite:person-chalkboard-outline",
                title: "Instructor Dashboard",
                url: "/orders"
            },
            {
                id: "4",
                icon: "ph:users-three",
                title: "Client Engagement",
                url: "/products"
            },
            {
                id: "5",
                icon: "tabler:chalkboard",
                title: "Class Performance",
                url: "/customers"
            },
            {
                id: "6",
                icon: "lucide:badge-dollar-sign",
                title: "Revenue Breakdown",
                url: "/marketing"
            },
        ]
    }
]

export {sidebarItems}