import React from 'react'
async function data(url) {
    "use cache"
    const res = await fetch(url)
    return await res.json()
}
export default async function getdata(url) {
    const temp = await data(url)
    return temp
}
