const Loginfooter=()=>{

const footer=[{
        title:"Meta"
    },
    {
        title:"About"
    },
    {
        title:"Blog"
    },
    {
        title:"Jobs"
    },
    {
        title:"Helps"
    },
    {
        title:"API"
    },
    {
        title:"Privacy"
    },
    {
        title:"Terms"
    },
    {
        title:"Locations"
    },
    {
        title:"Popular"
    },
    {
        title:"Instagram lite"
    },

    {
        title:"Meta AI"
    },
    {
        title:"Threads"
    },{
        title:"Constact uploading & Non-users"
    },
    {
        title:"Meta Verified"
    },

    
];

    return<>
     <div className="bg-black text-white p-7 text-xs ">
                {
                footer.map((i)=>{
                    return <a className="px-3 py-6" href="">{i.title}</a>
                   
                })
            }

            </div>
    </>
}
export default Loginfooter