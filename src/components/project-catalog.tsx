"use client";
import { useState } from "react";
import { Projects } from "@/components/v1-projects";
import type { FilterId } from "@/lib/portfolio-data";
export function ProjectCatalog(){const [filter,setFilter]=useState<FilterId>("all");return <Projects filter={filter} onFilter={setFilter}/>;}
