import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Market from './Market/Market'
function App() {
  const [count, setCount] = useState(0)
  const products=[
    {
      id:1,producturl:'https://images.unsplash.com/photo-1584865288642-42078afe6942?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGFudHxlbnwwfHwwfHx8MA%3D%3D', productname:'Pant',productPrice:120,isAvailable:true,
    },
    {
      id:2,producturl:'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U2hpcnR8ZW58MHx8MHx8fDA%3D', productname:'Shirt',productPrice:340,isAvailable:true,
    },
    {
      id:3,producturl:'https://images.unsplash.com/photo-1744551358303-46edae8b374b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a3VydGF8ZW58MHx8MHx8fDA%3D', productname:'Kurta',productPrice:573,isAvailable:true,
    },
    {
      id:4,producturl:'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dCUyMHNoaXJ0fGVufDB8fDB8fHww', productname:'Tshirt',productPrice:340,isAvailable:false,
    },{
      id:5,producturl:'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2lkcyUyMGNsb3RoZXN8ZW58MHx8MHx8fDA%3D', productname:'Kids',productPrice:420,isAvailable:true,
    },{
      id:6,producturl:'https://images.unsplash.com/photo-1548313093-370cf4ba3892?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnJpZGV8ZW58MHx8MHx8fDA%3D', productname:'Lahnga',productPrice:10000,isAvailable:true,
    },{
      id:7,producturl:'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8amFja2V0fGVufDB8fDB8fHww', productname:'Jacket',productPrice:6400,isAvailable:true,
    },{
      id:8,producturl:'https://images.unsplash.com/photo-1616663717839-2fea42e1a1f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VG93ZWx8ZW58MHx8MHx8fDA%3D', productname:'Towel',productPrice:760,isAvailable:true,
    },{
      id:9,producturl:'https://images.unsplash.com/photo-1736374143053-cb070a404533?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U2FyaXxlbnwwfHwwfHx8MA%3D%3D', productname:'Sari',productPrice:12000,isAvailable:true,
    }
    ,{
      id:10,producturl:'https://plus.unsplash.com/premium_photo-1691622499866-5929bf2cd2c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHRvcHxlbnwwfHwwfHx8MA%3D%3D', productname:'top',productPrice:560,isAvailable:true,
    },{
      id:11,producturl:'https://plus.unsplash.com/premium_photo-1673964918251-c9857a8e34a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmlnaHR5fGVufDB8fDB8fHww', productname:'Nighty',productPrice:430,isAvailable:false,
    },{
      id:12,producturl:'https://images.unsplash.com/photo-1745313452052-0e4e341f326c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a3VydGl8ZW58MHx8MHx8fDA%3D', productname:'Kurti',productPrice:450,isAvailable:true,
    },
    ,{
      id:10,producturl:'https://images.unsplash.com/photo-1568441556126-f36ae0900180?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fExpbmdlcmllfGVufDB8fDB8fHww', productname:'Lingerie',productPrice:560,isAvailable:true,
    },{
      id:11,producturl:'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S2lkcyUyMGNsb3RoZXN8ZW58MHx8MHx8fDA%3D', productname:'Formals',productPrice:3000,isAvailable:true,
    },{
      id:12,producturl:'https://images.unsplash.com/photo-1631245939104-906b762b2b83?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJ1cmtoYXxlbnwwfHwwfHx8MA%3D%3D', productname:'Burkha',productPrice:450,isAvailable:true,
    },
  ]

  return (
    <>

    <div className="container">
      {
        products.map((item)=>(
           <Market key={item.id} {...item} />
        ))
      }
    </div>
    </>
  )
}

export default App
