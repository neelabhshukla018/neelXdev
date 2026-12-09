// src/components/skills/layout/Explorer.tsx

"use client";

/**
 * ==========================================================
 * EXPLORER
 * ==========================================================
 * VS Code Explorer Panel
 */

import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
} from "lucide-react";

import { useExplorer } from "../hooks/useExplorer";
import { getAdaptiveIconProps } from "../utils/iconColor";


const CATEGORY_TITLES: Record<string,string> = {

  frontend: "Frontend",

  backend: "Backend",

  database: "Database",

  deployment: "Deployment",

  api: "API",

  ui: "UI / UX",

  ai: "Artificial Intelligence",

};



export default function Explorer() {


  const {
    groupedSkills,
    expandedFolders,
    toggleFolder,
    openTab,
    isExpanded,
    isSelected,
  } = useExplorer();



  const folders =
    Object.entries(groupedSkills);



  return (

    <aside
      className="
        flex
        h-full
        w-[220px]
        lg:w-[240px]
        xl:w-[270px]
        flex-col
        border-r
        border-slate-200
        bg-[#f8f8f8]
        dark:border-[#2b2b2b]
        dark:bg-[#1E1E1E]
      "
    >


      {/* =====================================================
          HEADER
      ====================================================== */}


      <div
        className="
          flex
          h-10
          items-center
          border-b
          border-slate-200
          px-3
          lg:px-4
          dark:border-[#2B2B2B]
        "
      >

        <h2
          className="
            text-xs
            font-semibold
            uppercase
            tracking-widest
            text-slate-500
            dark:text-[#B8B8B8]
          "
        >
          Explorer
        </h2>

      </div>




      {/* =====================================================
          FILE TREE
      ====================================================== */}


      <div
        className="
          flex-1
          overflow-y-auto
          py-2
        "
      >


        <div className="mb-2">


          {/* ROOT FOLDER */}


          <button
            onClick={() =>
              toggleFolder("skills")
            }
            className="
              flex
              w-full
              min-w-0
              items-center
              gap-1
              px-2
              py-1
              text-left
              text-sm
              text-slate-800
              hover:bg-slate-200/70
              dark:text-[#D4D4D4]
              dark:hover:bg-[#2A2D2E]
            "
          >


            {
              isExpanded("skills")
              ?
              <ChevronDown size={16}/>
              :
              <ChevronRight size={16}/>
            }



            {
              isExpanded("skills")
              ?

              <FolderOpen
                size={17}
                className="text-amber-500 dark:text-[#E8C170]"
              />

              :

              <Folder
                size={17}
                className="text-amber-500 dark:text-[#E8C170]"
              />

            }



            <span
              className="
                truncate
                font-medium
              "
            >
              skills
            </span>


          </button>





          {/* CATEGORIES */}



          {
            isExpanded("skills") && (

              <div className="ml-4">


                {
                  folders.map(
                    ([folder,skills])=>(


                      <div
                        key={folder}
                      >



                        {/* CATEGORY FOLDER */}


                        <button

                          onClick={() =>
                            toggleFolder(folder)
                          }

                          className="
                            flex
                            w-full
                            items-center
                            gap-1
                            px-2
                            py-1
                            text-left
                            text-sm
                            text-slate-700
                            hover:bg-slate-200/70
                            dark:text-[#CCCCCC]
                            dark:hover:bg-[#2A2D2E]
                          "
                        >


                          {
                            expandedFolders.includes(folder)
                            ?

                            <ChevronDown size={15}/>

                            :

                            <ChevronRight size={15}/>

                          }



                          {
                            expandedFolders.includes(folder)

                            ?

                            <FolderOpen
                              size={16}
                              className="text-amber-500 dark:text-[#E8C170]"
                            />

                            :

                            <Folder
                              size={16}
                              className="text-amber-500 dark:text-[#E8C170]"
                            />

                          }



                          <span
                            className="truncate"
                          >
                            {
                              CATEGORY_TITLES[folder] ?? folder
                            }
                          </span>



                        </button>                        {/* FILES */}

                        {
                          expandedFolders.includes(folder) && (

                            <div
                              className="
                                ml-5
                              "
                            >

                              {
                                skills.map((skill)=>(

                                  <button
                                    key={skill.id}

                                    onClick={() =>
                                      openTab(skill.id)
                                    }

                                    className={`
                                      flex
                                      w-full
                                      min-w-0
                                      items-center
                                      gap-2
                                      rounded
                                      px-2
                                      py-1
                                      text-left
                                      text-sm
                                      transition

                                      ${
                                        isSelected(skill.id)

                                        ?

                                        "bg-[#007ACC]/15 font-medium text-[#005A9E] dark:bg-[#37373D] dark:text-white"

                                        :

                                        "text-slate-600 hover:bg-slate-200/70 dark:text-[#BDBDBD] dark:hover:bg-[#2A2D2E]"
                                      }
                                    `}
                                  >


                                    {/* REAL TECHNOLOGY ICON */}

                                    {
                                      (() => {

                                        const Icon =
                                          skill.icon;
                                        const iconProps =
                                          getAdaptiveIconProps(skill.color);


                                        return (

                                          <Icon
                                            size={15}
                                            color={iconProps.color}
                                            className={iconProps.className}
                                          />

                                        );

                                      })()
                                    }



                                    <span
                                      className="
                                        truncate
                                      "
                                    >
                                      {skill.name}.ts
                                    </span>


                                  </button>

                                ))
                              }


                            </div>

                          )
                        }


                      </div>


                    )

                  )

                }


              </div>

            )

          }


        </div>


      </div>




      {/* =====================================================
          FOOTER
      ====================================================== */}


      <div
        className="
          border-t
          border-slate-200
          p-2
          lg:p-3
          text-[11px]
          text-slate-500
          dark:border-[#2B2B2B]
          dark:text-[#7D7D7D]
        "
      >

        {
          folders.reduce(
            (sum,[,skills]) =>
              sum + skills.length,
            0
          )
        }

        {" "}
        
        Skills Loaded


      </div>


    </aside>

  );

}