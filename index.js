import { createClient } from '@supabase/supabase-js' 

const supabaseUrl = 'https://rpbagsdvvjiftgumaaik.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwYmFnc2R2dmppZnRndW1hYWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczNTQ2NDgsImV4cCI6MjA5MjkzMDY0OH0.902kGJmefmI1N1fUaa9qIVUTxT33TI5i2cYfhu7YNko' 
const supabase = createClient(supabaseUrl, supabaseKey) 

async function obtenerEstudiantes() { 
    console.log("Conectando con SupaBase...");

const { data, error } = await supabase 
.from('Estudiantes') 
.select('*') 

if (error) { 
console.log('Error:', error) 
} else { 
console.log('Datos:', data) 
} 
} 
obtenerEstudiantes() 