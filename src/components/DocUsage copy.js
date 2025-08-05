import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import image1 from '../assets/Images/purpose/registration_image.jpg'

export default function DocUsage() {
  return (
    <>
     <div className="flex lg:px-16 md:my-8 my-5">
                <hr className="w-full m-auto border-t-2 border-gray-300" />
                <h4 className='text-4xl text-center font-semibold w-full whitespace-nowrap'>
                Document Usage
                </h4>
                <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>
         {/* <p className='text-2xl font-bold'>List of places you can use the Electotral List</p> */}
    <div className='flex gap-5 lg:mx-16 mt-5'>
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image1}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Domicile Certificate
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Domicile Certificate
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image1}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Property Registration
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Property Registration
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image1}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Caste Certificate
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Caste Certificate
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image1}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Date of Birth Certificate
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Date of Birth Certificate
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image1}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          Compensation for Refuge(NPR)
          </Typography>
          <Typography variant="body2" color="text.secondary">
          Compensation for Refuge(NPR)
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
    </>
  );
}
