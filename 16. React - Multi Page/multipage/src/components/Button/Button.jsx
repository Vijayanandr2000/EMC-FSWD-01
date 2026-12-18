import "./Button.css"


function Button({
  label,
  varient,
  click
}){
  return(
    <button className={varient} onClick={function(){
      click()
    }}>
      {label}
    </button>
  )
}

export default Button
