function PersonalDetails(){
    const firstName="Sara";
    const lasttName="Bismut";
    const id="328335294";
    const birthDate=2005;
    const date=new Date().getFullYear();
    const adress="Kiryat Ata"
    return (<>
    <h1>Personal Details</h1>
    <p>firstName: {firstName}</p>
    <p>lasttName: {lasttName}</p>
    <p>id: {id}</p>
    <p>age: {date-birthDate}</p>
    <p>adress: {adress}</p>
    <button onClick={()=>console.log(firstName,lasttName)}>Click me</button>
    </>
)
}
export default PersonalDetails;