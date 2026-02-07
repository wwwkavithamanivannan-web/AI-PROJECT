import React from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../../@/components/ui/dropdown-menu"

import { HiOutlineTrash } from "react-icons/hi2"
function DropDownOption({ children, handleOnDelete }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>{children}</DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={handleOnDelete}>
                    <div className='flex items-center gap-1 cursor-pointer'>
                        <HiOutlineTrash></HiOutlineTrash>Delete
                    </div>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>

    )
}

export default DropDownOption