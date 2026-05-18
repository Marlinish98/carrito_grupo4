const express = require('express');
const cors = require('cors');
const Carrito = require('./models/Carrito')
const app = express();

app.use(cors());
app.use(express.json());

app.get('/carrito',async(req,res)=> {
    try {

        const carrito= await Carrito.findAll();

        if(carrito.length > 0){
            res.status(200).json({
                message: 'Carrito Cargado con éxito',
                data: carrito,
            });
        }else{
            res.status(400).json({
                message: 'No hay productos',
                data: [],
            });
        }
        


    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener los productos del carrito',
            error: error.message,
        });
    }
})

app.post('/carrito', async (req,res) => {

    try {

        const carrito = await Carrito.create(req.body);

        if(carrito){
            res.status(200).json({
                message: 'Producto agregado correctamente',
                data: carrito,
            });
        }else{
            res.status(400).json({
                message: 'Error al agregar al carrito',
                data: [],
            });
        }
    

    } catch (error) {
        res.status(500).json({
            message: 'Error al crear productos',
            error: error.message,
        });
    }

});


app.put('/carrito/:id', async (req, res) => {
    try {

        const [carrito] = await Carrito.update(req.body, {
            where: {
                id: req.params.id,
            },
        });

        if(carrito ){
            res.status(200).json({
                message: 'Producto actualizado correctamente',
                data: carrito,
            });
        }else{
            res.status(400).json({
                message: 'Error al actualizar producto',
                data: [],
            });
        }
        
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar productos',
            error: error.message,
        });
    }
});

app.delete('/carrito/:id', async (req, res) => {
    try {

        const carrito = await Carrito.destroy({
            where: {
                idcarrito: req.params.id,
            },
        });
        
        if(producto){
            res.status(200).json({
                message: 'Producto eliminado del Carrito',
                data: carrito,
            });
        }else{
            res.status(400).json({
                message: 'Error al eliminar producto',
                data: [],
            });
        }
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar productos',
            error: error.message,
        });
    }
})
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});