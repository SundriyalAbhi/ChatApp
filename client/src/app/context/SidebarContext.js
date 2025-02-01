"use client"

let SidebarData = {}

import { createContext, useReducer } from "react"

export const SidebarContext = createContext()

function reducer(state,action){
    switch (action.type) {
        case "Siderbar_Data":
         let SidebarState = {...action.payload} 
         return SidebarState
        default:
          state;
    }
}

export const SiderbarProvider = ({children})=>{
    const [state,Sidebardispatch] = useReducer(reducer,SidebarData)

    return(
        <SidebarContext.Provider value={{UserSidebarData:state,Sidebardispatch}}>
            {children}
        </SidebarContext.Provider>
    )
}