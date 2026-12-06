// Embedded entries keep their existing workExperience type and field names.
export default {
    name:'workExperience',
    title:'Work Experience',
    type:'object',
    fields:[
           {name:'name',
               title:'name',
               type:'string'
            },
            {
                name:'company',
                title:'Company',
                type:'string'
            },
            {
                name:'desc',
                title:'Desc',
                type:'string'
            }
    ]
}
