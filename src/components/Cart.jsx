import { Outlet, useOutletContext } from "react-router";

function Cart(){
    const {cart,increase,decrease} = useOutletContext();

    if(cart.length == 0){
        return(
            <div className="text-5xl md:text-6xl lg:text-7xl text-center text-red-400 font-semibold my-20 py-10 tracking-wide">
                CART IS EMPTY.....
            </div>
        )
    }
    return (
        <>
            {cart.map((item)=>(
                <div className="flex flex-col md:flex-row items-center justify-between my-5 mx-auto max-w-5xl hover:bg-yellow-100 transition-all duration-200 px-10 py-6 border border-gray-300 rounded-2xl shadow-md"> 
                    <div className="flex justify-center items-center h-32 w-32 overflow-hidden bg-white rounded-lg shadow-sm"> 
                        <img src={item.image.trim()} alt="" className="object-contain h-full w-full"/>
                    </div>
                    <div className="text-teal-900 text-center md:text-left mt-4 md:mt-0">
                        <h2 className="font-semibold text-lg mb-2">{item.title}</h2>
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <button onClick={()=>{decrease(item)}} className="px-3 py-1 bg-red-300 rounded-lg text-white text-lg font-bold hover:bg-red-400 transition">-</button>
                            <p className="text-xl font-semibold">{item.quantity}</p>
                            <button onClick={()=>{increase(item)}} className="px-3 py-1 bg-green-300 rounded-lg text-white text-lg font-bold hover:bg-green-400 transition">+</button>
                        </div>
                    </div>
                </div>
            ))}
        </>
    )
}


export default Cart;
