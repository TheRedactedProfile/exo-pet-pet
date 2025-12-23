# exo-pet-pet

Genera un GIF animado de una mascota acariciando un avatar cuadrado con opciones avanzadas de personalización.

El avatar rebotará hacia arriba y abajo para simular las caricias, con control total sobre la intensidad, velocidad y más.

## Instalación

```bash
npm install exo-pet-pet
```

## Uso básico

```javascript
const petPetGif = require('exo-pet-pet')

const generarGif = async () => {
    const gifAnimado = await petPetGif('https://ejemplo.com/avatar.png')
    return gifAnimado
}
```

## Ejemplo con Discord.js

```javascript
const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const petPetGif = require('exo-pet-pet');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('petpet')
        .setDescription('Crea un gif pet pet del avatar de un usuario')
        .addUserOption(option => 
            option.setName('usuario')
                .setDescription('Usuario a acariciar')
                .setRequired(true)),
    
    async execute(interaction) {
        await interaction.deferReply();

        const user = interaction.options.getUser('usuario');
        const avatarUrl = user.displayAvatarURL({ extension: 'png', size: 256 });

        const petGif = await petPetGif(avatarUrl);
        const attachment = new AttachmentBuilder(petGif, { name: 'petpet.gif' });

        await interaction.editReply({ files: [attachment] });
    },
};
```

## Guardar el GIF en archivo

```javascript
const petPetGif = require('exo-pet-pet')
const fs = require('fs')

const guardarGif = async (avatarURL) => {
    const gifAnimado = await petPetGif(avatarURL)
    
    fs.writeFile('resultado.gif', gifAnimado, (err) => {
        if (err) {
            console.log('Error al guardar el archivo')
        } else {
            console.log('GIF guardado exitosamente')
        }
    })
}
```

## Opciones de configuración

```javascript
const gifAnimado = await petPetGif('https://ejemplo.com/avatar.png', {
    resolution: 128,
    delay: 20,
    backgroundColor: 'red',
    frames: 10,
    squishFactor: 1.0,
    reverseAnimation: false
})
```

### Parámetros disponibles

| Parámetro | Tipo | Por defecto | Descripción |
|-----------|------|-------------|-------------|
| `resolution` | Number | 128 | Ancho y alto del GIF en píxeles |
| `delay` | Number | 20 | Retraso entre frames en milisegundos |
| `backgroundColor` | String | null | Color de fondo (red, #ff0000, rgba(255,0,0,0.5), null = transparente) |
| `frames` | Number | 10 | Número de frames (más = más suave) |
| `squishFactor` | Number | 1.0 | Intensidad del aplastamiento (0.5 = suave, 2.0 = intenso) |
| `reverseAnimation` | Boolean | false | Invertir dirección de la animación |

## Ejemplos de uso

### GIF de alta resolución
```javascript
await petPetGif(avatarURL, { resolution: 256 })
```

### GIF más lento y suave
```javascript
await petPetGif(avatarURL, { delay: 30, frames: 15 })
```

### Efecto intenso
```javascript
await petPetGif(avatarURL, { squishFactor: 2.0 })
```

### Efecto suave
```javascript
await petPetGif(avatarURL, { squishFactor: 0.5 })
```

### Animación invertida
```javascript
await petPetGif(avatarURL, { reverseAnimation: true })
```

### Con fondo personalizado
```javascript
await petPetGif(avatarURL, { backgroundColor: 'rgba(0, 0, 0, 0.5)' })
```

### Configuración completa
```javascript
await petPetGif(avatarURL, {
    resolution: 200,
    delay: 15,
    backgroundColor: '#ffffff',
    frames: 12,
    squishFactor: 1.5,
    reverseAnimation: false
})
```

## Funciones adicionales

### Generar como Stream
```javascript
const stream = await petPetGif.generateStream(avatarURL, options)
```

### Generar como Base64
```javascript
const base64 = await petPetGif.generateBase64(avatarURL, options)
```

### Limpiar caché
```javascript
petPetGif.clearCache()
```

## Requisitos

- Node.js >= 14.0.0
- Las imágenes deben ser accesibles vía URL o Buffer

## Características

- Alta performance con @napi-rs/canvas
- Generación eficiente con gif-encoder-2
- Animación personalizable
- Transparencia y fondos personalizados
- Caché inteligente
- Múltiples formatos de salida (Buffer, Stream, Base64)

## Casos de uso

- Bots de Discord, Telegram, Slack
- Generadores de memes
- Herramientas de redes sociales
- Aplicaciones web interactivas

## Licencia

ISC

## Changelog

### v3.1.0
- Migración a gif-encoder-2 para mejor compatibilidad
- Opción `frames` para controlar número de frames
- Opción `squishFactor` para ajustar intensidad
- Opción `reverseAnimation` para invertir animación
- Función `generateStream()` para streams
- Función `generateBase64()` para formato base64
- Función `clearCache()` para gestión de memoria
- Mejoras de rendimiento

### v3.0.0
- Versión inicial con @napi-rs/canvas
- Soporte básico para generación de GIFs