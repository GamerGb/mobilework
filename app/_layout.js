import { Stack } from 'expo-router';

export default function RootLayout(){
  return (
    <Stack>
      <Stack.Screen name="index" options={{headerShow:false}}/>
      <Stack.Screen name="register" options={{title:'Criar conta'}}/>
      <Stack.Screen name="(apps)" options={{headerShow:false}}/>
      
    </Stack>
  )
}