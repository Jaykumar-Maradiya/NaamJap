// // offline dataStore

// import Realm from "realm";

// // Define schema 
// export const exmapleSchema = {
//     name: "Example",
//     primaryKey : 'id',
//     properties: {
//         id: 'int',
//         title : 'string',
//         completed: 'bool',
//     },
// };

// // Initialize Realm and open a connection

// export const realmInstance = async ()=>{
//     return await Realm.open({
//         path:'example.realm',
//         schema: [exmapleSchema],
//     });
// };

// // save data to Realm

// export const saveExampleToRealm = async (data) =>{
//     const realm = await realmInstance();

//     try {
//         realm.write(()=>{
//             realm.create(
//                 'Example',
//                 {
//                     id: data.id,
//                     title: data.title,
//                     completed: data.completed,
//                 }
//             )
//         })
//     } catch (error) {
//         console.error("Error writing to realm",error)
//     }finally{
//         realm.close();
//     };
// };

// // fetch data from realm

// export const getExampleFromRealm = async () =>{
//     const realm = await realmInstance();
//     const examples = realm.objects('Example');

//     if(examples.length > 0){
//         return examples.map(data =>({
//             id: data.id,
//             title: data.title,
//             completed: data.completed,
//         }));
//     }else{
//         throw new Error('No data found in realm')
//     }
        
// }