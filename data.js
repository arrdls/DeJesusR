var APP_DATA = {
  "scenes": [
    {
      "id": "0-perspective",
      "name": "Perspective",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4673031884258343,
          "pitch": 0.32757238142995604,
          "rotation": 0,
          "target": "1-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-gate",
      "name": "Gate",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.11740382748367928,
          "pitch": 0.1481341034205279,
          "rotation": 0,
          "target": "2-front-yard"
        },
        {
          "yaw": 2.264100453274226,
          "pitch": 0.2140486159008823,
          "rotation": 3.141592653589793,
          "target": "0-perspective"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-front-yard",
      "name": "Front Yard",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5661794657381716,
          "pitch": 0.21807274591162695,
          "rotation": 0,
          "target": "1-gate"
        },
        {
          "yaw": -1.5699818871817701,
          "pitch": 0.0056693980344348915,
          "rotation": 6.283185307179586,
          "target": "10-lanai"
        },
        {
          "yaw": -0.3906744591676379,
          "pitch": 0.0055664228303164975,
          "rotation": 4.71238898038469,
          "target": "3-main-door"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-main-door",
      "name": "Main Door",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.23732449079278872,
          "pitch": 0.24676186865539407,
          "rotation": 0,
          "target": "4-foyer"
        },
        {
          "yaw": -0.4160711346156134,
          "pitch": 0.3288090202793068,
          "rotation": 0,
          "target": "2-front-yard"
        },
        {
          "yaw": -0.7789794881176579,
          "pitch": 0.3884314733895273,
          "rotation": 0,
          "target": "1-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.2543687413034004,
          "pitch": 0.2692998942586424,
          "rotation": 0,
          "target": "3-main-door"
        },
        {
          "yaw": -0.2931289339102978,
          "pitch": 0.29101328159971374,
          "rotation": 0,
          "target": "5-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.9531506295592571,
          "pitch": -0.05223505568313591,
          "rotation": 0,
          "target": "17-2f-hallway"
        },
        {
          "yaw": -1.3468636777840217,
          "pitch": 0.19226581636401718,
          "rotation": 0,
          "target": "6-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6481710166806103,
          "pitch": -0.14362381471907426,
          "rotation": 0,
          "target": "17-2f-hallway"
        },
        {
          "yaw": -0.08903018161900356,
          "pitch": 0.0858330565618246,
          "rotation": 0,
          "target": "5-living"
        },
        {
          "yaw": -2.2175530633704685,
          "pitch": 0.0921104880444652,
          "rotation": 0,
          "target": "11-kitchen"
        },
        {
          "yaw": 1.83750506908763,
          "pitch": 0.14797972187767527,
          "rotation": 0,
          "target": "10-lanai"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-powder-room",
      "name": "Powder Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "8-guest-room",
      "name": "Guest Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "9-guest-toilet--bathe",
      "name": "Guest Toilet & Bathe",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "10-lanai",
      "name": "Lanai",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5215188658487726,
          "pitch": 0.14064810919414228,
          "rotation": 0,
          "target": "2-front-yard"
        },
        {
          "yaw": 1.5530672147812918,
          "pitch": 0.0705695648847584,
          "rotation": 7.853981633974483,
          "target": "16-rear"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9404985348407138,
          "pitch": 0.06778265717682075,
          "rotation": 0,
          "target": "12-pantry"
        },
        {
          "yaw": 1.5182288440501077,
          "pitch": 0.029451724690225944,
          "rotation": 0,
          "target": "13-service-kitchen"
        },
        {
          "yaw": -1.335841946769822,
          "pitch": 0.05693282781482978,
          "rotation": 0,
          "target": "6-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-pantry",
      "name": "Pantry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.6594602086511347,
          "pitch": 0.07784876432360477,
          "rotation": 0,
          "target": "11-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-service-kitchen",
      "name": "Service Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5138263812347112,
          "pitch": 0.07509006714406397,
          "rotation": 0,
          "target": "11-kitchen"
        },
        {
          "yaw": 0.5626322954445051,
          "pitch": 0.15939132953833024,
          "rotation": 4.71238898038469,
          "target": "14-maids-room"
        },
        {
          "yaw": 0.7408431919186089,
          "pitch": 0.1442399044415712,
          "rotation": 4.71238898038469,
          "target": "15-maids-toilet--bath"
        },
        {
          "yaw": 0.9719901380425693,
          "pitch": 0.177577094150017,
          "rotation": 0,
          "target": "16-rear"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-maids-room",
      "name": "Maids Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.420174260381586,
          "pitch": 0.16282480577389968,
          "rotation": 0,
          "target": "13-service-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-maids-toilet--bath",
      "name": "Maids Toilet & Bath",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6618061923302374,
          "pitch": 0.2005262848067204,
          "rotation": 0,
          "target": "16-rear"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-rear",
      "name": "Rear",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5332636026702584,
          "pitch": 0.25250862334426927,
          "rotation": 1.5707963267948966,
          "target": "15-maids-toilet--bath"
        },
        {
          "yaw": 0.32762144925979086,
          "pitch": 0.03538908603977475,
          "rotation": 7.853981633974483,
          "target": "14-maids-room"
        },
        {
          "yaw": -0.05636700539601769,
          "pitch": 0.11163170509678366,
          "rotation": 0,
          "target": "13-service-kitchen"
        },
        {
          "yaw": 3.1057773744060633,
          "pitch": 0.22203186155216414,
          "rotation": 4.71238898038469,
          "target": "10-lanai"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-2f-hallway",
      "name": "2F Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.24948882783558446,
          "pitch": 0.6779106047261223,
          "rotation": 9.42477796076938,
          "target": "6-dining"
        },
        {
          "yaw": -1.916485270996933,
          "pitch": 0.5549785394349946,
          "rotation": 9.42477796076938,
          "target": "5-living"
        },
        {
          "yaw": -0.8736903278452512,
          "pitch": -0.31245930597036775,
          "rotation": 0,
          "target": "22-3f-hallway"
        },
        {
          "yaw": 0.730852631759527,
          "pitch": 0.14497273204604788,
          "rotation": 0,
          "target": "18-master-bedroom"
        },
        {
          "yaw": -2.9855665589217146,
          "pitch": 0.2026194658271585,
          "rotation": 0,
          "target": "21-study-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-master-bedroom",
      "name": "Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2562774233503671,
          "pitch": 0.06675285325283653,
          "rotation": 0,
          "target": "17-2f-hallway"
        },
        {
          "yaw": -0.8891772640399367,
          "pitch": 0.07261244060198813,
          "rotation": 0,
          "target": "19-masters-toilet--bath"
        },
        {
          "yaw": -0.5849717257452447,
          "pitch": 0.0742867158712528,
          "rotation": 0,
          "target": "20-masters-walk-in-closet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-masters-toilet--bath",
      "name": "Masters Toilet & Bath",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.058226710405741,
          "pitch": 0.13391622814961934,
          "rotation": 0,
          "target": "18-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-masters-walk-in-closet",
      "name": "Masters Walk-In-Closet",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.9015527203085547,
          "pitch": 0.12105606684322368,
          "rotation": 0,
          "target": "18-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-study-area",
      "name": "Study Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4052991714472771,
          "pitch": 0.21115234734134702,
          "rotation": 0,
          "target": "17-2f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-3f-hallway",
      "name": "3F Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6357424710028994,
          "pitch": 0.45609720549238375,
          "rotation": 3.141592653589793,
          "target": "17-2f-hallway"
        },
        {
          "yaw": -0.2044317739722885,
          "pitch": 0.03382219758921323,
          "rotation": 4.71238898038469,
          "target": "23-bedroom-1"
        },
        {
          "yaw": 0.06613317838210087,
          "pitch": 0.04307222652708731,
          "rotation": 0,
          "target": "24-bedroom-2"
        },
        {
          "yaw": 0.4149861653784299,
          "pitch": 0.036875344134724486,
          "rotation": 1.5707963267948966,
          "target": "25-3f-toilet--bath"
        },
        {
          "yaw": 0.8155132024343814,
          "pitch": 0.08809567987770173,
          "rotation": 0,
          "target": "26-storage"
        },
        {
          "yaw": 2.9894835592574367,
          "pitch": 0.0868964934614489,
          "rotation": 0,
          "target": "27-family-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-bedroom-1",
      "name": "Bedroom 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.971035063713135,
          "pitch": 0.1066087838430505,
          "rotation": 0,
          "target": "22-3f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-bedroom-2",
      "name": "Bedroom 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.88978677266471,
          "pitch": 0.13762401362149035,
          "rotation": 0,
          "target": "22-3f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-3f-toilet--bath",
      "name": "3F Toilet & Bath",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5542898409494654,
          "pitch": 0.0008531342823125954,
          "rotation": 0,
          "target": "22-3f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-storage",
      "name": "Storage",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.6848570388779898,
          "pitch": 0.13860816190544512,
          "rotation": 0,
          "target": "22-3f-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-family-area",
      "name": "Family Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5625237859784846,
          "pitch": 0.04753834393024903,
          "rotation": 0,
          "target": "22-3f-hallway"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "DeJesusR",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
