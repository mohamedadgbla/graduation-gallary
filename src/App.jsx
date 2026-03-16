import { useState } from 'react'
import './index.css'
import b1 from "./assets/images/b1.png";
function App() {
  return (
    < > 
    <div class = 'pb-200'>  
       {/*basic cards  */}
       <div class=' mx-auto flex max-w-sm mt-5 bg-blue-900 p-6 rounded-lg gap-x-4 items-center ' >
         <img
            class="size-12 shrink-0 rounded-lg"
            src={b1}
            alt="mao Logo"
          />
         <div>
             <div class='text-xl text-black font-medium '>Mao Master</div>
             <p class='text-gray text-sm '>You have a message !</p>
         </div>
        </div> 

        <div class=' mx-auto flex max-w-sm mt-5 bg-blue-900 p-6 rounded-lg gap-x-4 items-center ' >
         <img
            class="size-12 shrink-0 rounded-lg"
            src={b1}
            alt="mao Logo"
          />
         <div>
             <div class='text-xl text-black font-medium '>Mao Master</div>
             <p class='text-gray text-sm '>You have a message !</p>
             <button class="mt-3 px-6 py-2 bg-stone-700 text-white text-lg font-medium rounded-lg shadow-md hover:bg-stone-800 hover:shadow-lg transition duration-300 ease-in-out">
              Messages
             </button>

         </div>
        </div> 
        {/* reponsive card */}
        <div class="bg-amber-300 mx-auto  rounded-2xl flex gap-x-4  items-center max-w-sm flex-col gap-2 p-8 mt-4 sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...">
        <img class="mx-auto block size-16 shrink-0 rounded-full sm:mx-0 sm:shrink-0" src={b1} alt="third img" />
        <div class="space-y-2 text-center sm:text-left items-center">
          <div class="space-y-0.5">
            <p class="text-lg font-semibold text-black">Erin Lindford</p>
            <p class="font-medium text-gray-500">Product Engineer</p>
          </div>
          <button class="bg-sky-500 px-2 py-2 rounded-2xl m-2 hover:bg-sky-700 ... text-purple-600">
            Message
          </button>
        </div>
      </div>
{/* grid col */}
      <div class="grid grid-cols-2 sm:grid-cols-3 bg-black text-white rounded-3xl mt-3 gap-3 px-3 py-20 justify-center text-left ">
          <div> Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo architecto aut fugiat et repellendus distinctio labore adipisci voluptatum, cum perferendis ratione. Ipsum laboriosam in facilis commodi nam, est facere modi quod. Exercitationem officia quas veniam placeat commodi provident animi, ipsa, distinctio aperiam blanditiis soluta ad. Harum doloribus assumenda magnam. Doloremque!
          </div>
          <div> Iam amaomaster dolor sit amet consectetur adipisicing elit. Explicabo architecto aut fugiat et repellendus distinctio labore adipisci voluptatum, cum perferendis ratione. Ipsum laboriosam in facilis commodi nam, est facere modi quod.laceat commodi provident animi, ipsa, distinctio aperiam blanditiis soluta ad. Harum doloribus assumenda magnam. Doloremque!
          </div>
          <div> Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo architecto aut fugiat et repellendus distinctio labore adipisci voluptatum, cum perferendis ratione. Ipsum laboriosam in facilis commodi nam, est facere modi quod. Exercitationem officia quas veniam placeat commodi provident animi, ipsa, distinctio aperiam blanditiis soluta ad. Harum doloribus assumenda magnam. Doloremque!
          </div>
      </div>
        
        {/* contributors */}
  <div class="flex items-center space-x-2 text-base">
  <div class="flex items-center space-x-2 text-base">
    <h4 class="font-semibold text-slate-900">Contributors</h4>
    <span class="bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 ...">204</span>
  </div>
  <div class="mt-3 flex -space-x-2 overflow-hidden">
    <img class="inline-block h-12 w-12 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
    <img class="inline-block h-12 w-12 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
    <img class="inline-block h-12 w-12 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" alt="" />
    <img class="inline-block h-12 w-12 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
    <img class="inline-block h-12 w-12 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" />
      </div>
      <div class="mt-3 text-sm font-medium">
        <a href="#" class="text-blue-500">+ 198 others</a>
      </div>
    </div>


     </div>
    </>

  )
}

export default App
