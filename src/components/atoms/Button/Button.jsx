import { cn } from "../../../utils/utils"

function Button({children, variant = 'primary', className, onClick}){
    return(
        <button onClick={onClick} className={cn('!px-4 !py-2 font-extralight tracking-wide transition ease-in-out duration-500 cursor-pointer',
            variant === 'primary' && 'bg-transparent border border-white text-white hover:bg-white hover:opacity-80 hover:border hover:text-gray-700',
            variant === 'secondary' && 'bg-gray-700 border-0 text-white hover:text-gray-700 hover:border hover:border-gray-700 hover:bg-white',
            className
        )}>{children}</button>
    )
}

export default Button