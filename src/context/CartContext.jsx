import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(() => {

    const carritoGuardado = localStorage.getItem("carrito");

    return carritoGuardado

      ? JSON.parse(carritoGuardado)

      : [];

  });

  const [descuento, setDescuento] = useState(() => {

    const descuentoGuardado = localStorage.getItem("descuento");

    return descuentoGuardado

      ? Number(descuentoGuardado)

      : 0;

  });

  useEffect(() => {

    localStorage.setItem(

      "carrito",

      JSON.stringify(cart)

    );

  }, [cart]);

  useEffect(() => {

    localStorage.setItem(

      "descuento",

      descuento

    );

  }, [descuento]);

  const addToCart = (producto, cantidad) => {

    const existe = cart.find(

      item => item.id === producto.id

    );

    if (existe) {

      setCart(

        cart.map(item =>

          item.id === producto.id

            ? {

                ...item,

                cantidad:

                  item.cantidad + cantidad

              }

            : item

        )

      );

    } else {

      setCart([

        ...cart,

        {

          ...producto,

          cantidad

        }

      ]);

    }

  };

  const removeFromCart = (id) => {

    setCart(

      cart.filter(

        item => item.id !== id

      )

    );

  };

  const clearCart = () => {

    setCart([]);

    setDescuento(0);

    localStorage.removeItem("descuento");

  };

  const aplicarDescuento = (porcentaje) => {

    setDescuento(Number(porcentaje));

  };

  const quitarDescuento = () => {

    setDescuento(0);

  };

  const totalProductos = cart.reduce(

    (acc, item) =>

      acc + item.cantidad,

    0

  );

  const subtotal = cart.reduce(

    (acc, item) =>

      acc +

      item.precio *

      item.cantidad,

    0

  );

  const montoDescuento =

    subtotal *

    descuento /

    100;

  const totalCompra =

    subtotal -

    montoDescuento;

  return (

    <CartContext.Provider

      value={{

        cart,

        addToCart,

        removeFromCart,

        clearCart,

        totalProductos,

        subtotal,

        descuento,

        montoDescuento,

        totalCompra,

        aplicarDescuento,

        quitarDescuento

      }}

    >

      {children}

    </CartContext.Provider>

  );

};