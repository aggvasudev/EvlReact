import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import image1 from '../assets/Images/purpose/registration_image1.jpeg'
import image2 from '../assets/Images/purpose/registration_image2.jpeg'
import image3 from '../assets/Images/purpose/registration_image3.jpeg'
import image4 from '../assets/Images/purpose/registration_image4.jpeg'
import image5 from '../assets/Images/purpose/registration_image5.jpeg'

export default function DocUsage() {

    const [flipped, setFlipped] = useState(false);

    const handleMouseEnter = () => {
        setFlipped(true);
    };

    const handleMouseLeave = () => {
        setFlipped(false);
    };
    return (
        <>
            <div className="flex lg:px-16 md:my-8 my-5">
                <hr className="w-full m-auto border-t-2 border-gray-300" />
                <h4 className='text-4xl text-center font-semibold w-full whitespace-nowrap'>
                    EVL Document Usage
                </h4>
                <hr className="w-full m-auto border-t-2 border-gray-300" />
            </div>

            {/* <p className='text-2xl font-bold'>List of places you can use the Electotral List</p> */}
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:mx-16 mt-5 mx-4 justify-center'>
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
                            image={image2}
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
                            image={image3}
                            alt="green iguana"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                Caste certificate
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Caste certificate
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
                <Card sx={{ maxWidth: 345 }}>
                    <CardActionArea>
                        <CardMedia
                            component="img"
                            height="140"
                            image={image4}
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
                            image={image5}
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
