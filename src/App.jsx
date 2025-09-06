import { useState , useCallback,useEffect,useRef} from 'react'


function App() {
  const [length, setlength] = useState(8)
  const [havenumber , sethavenumber] =useState(false)
  const [havechar , sethavechar] =useState(false)
  const [password , setpassword] = useState("")
  const passwordref=useRef(null)

  const passwordgenerator = useCallback(() =>{
    let pass=""
    let str=
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(havenumber) str+="0123456789"
    if(havechar) str+="!@#$%^&*()~{}[]+=-?/_"

    for (let i = 1; i <= length; i++) {
      let char= Math.floor(Math.random()* str.length +1)
      pass += str.charAt(char)

    }

    setpassword(pass)

  } , [ length , havenumber , havechar , setpassword])

  const copyPasswordToClipboard= useCallback(() =>{
    passwordref.current?.select();
    passwordref.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  } , [password])

  useEffect(() =>{passwordgenerator()}, [length , havenumber, havechar ,passwordgenerator])

  return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
      <h1 className='text-white text-center'>Password generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden'>
        <input type="text" 
              value={password}
              className='outline-none w-full py-1 px-3 my-3 rounded-lg'
              placeholder='password'
              readOnly
              ref={passwordref}
        />
        <button onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 my-3 mx-3 shrink-0 rounded-lg'>copy</button>
      </div>

      <div className='flex text-sm gap-x-2 py-3'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) =>{setlength(e.target.value)}}      
            />
            <label>length:{length}</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
             defaultChecked={havenumber}
             id="numberinput"
             onChange={() => {sethavenumber((e) => !e)}}
            />
            <label htmlFor="numberinput">Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
             defaultChecked={havechar}
             id="charinput"
             onChange={() => {sethavechar((e) => !e)}}
            />
            <label htmlFor="charinput">SpecialCharacters</label>
          </div>
      </div>
     </div>
    </>
  )
}

export default App
