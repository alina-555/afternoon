import React from 'react'
import { Link } from 'react-router-dom'

function SideBarMenu({
    items,
    onClick,
}) {
    return (
        <nav className="flex flex-col items-start w-full">
            {items.map(({ name, icon: Icon, href }) => (
                <Link
                    key={name}
                    to={href}
                    onClick={onClick}
                    className="w-full flex items-center justify-start gap-3 rounded-lg !px-3 !py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                    <div>
                        <Icon className="h-5 w-5" />
                    </div>
                    {name}
                </Link>
            ))}
        </nav>
    )
}

export default SideBarMenu