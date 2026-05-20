import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helpers"

type OrderTotalProps = {
    order: OrderItem[],
    tip: number,
    placeOrder: () => void
}



export default function OrderTotals({order, tip, placeOrder}: OrderTotalProps) {


    const subtotalAmount = useMemo( ()=> order.reduce ( (total,item)=>total + (item.quantity * item.price),0),[order])
    
    const tipAmount = useMemo(() =>subtotalAmount * tip,[tip, order])

    const totalAmount = useMemo( () => subtotalAmount + tipAmount, [tip, order])
  return (
    <>
    <div className="space-y-3">
        <h2 className="font-black text-2xl">Totals and tips</h2>
        <p> subtotal to pay: {''}
            <span className="font-bold"> {formatCurrency(subtotalAmount)}</span>
        </p>


        <p> Tips: {''}
            <span className="font-black"> {formatCurrency(tipAmount)}</span>
        </p>

        <p> Paying total: {''}
            <span className="font-black"> {formatCurrency(totalAmount)}</span>
        </p>
        
    </div>

    <button className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10 cursor-pointer disabled:cursor-auto"
    disabled={totalAmount === 0}
    onClick={placeOrder}>

        Save Order


    </button>
    
    </>
  )
}
