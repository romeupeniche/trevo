import * as React from "react";
import Svg, { Defs, ClipPath, Path, G, SvgProps } from "react-native-svg";
const KegEmpty = ({ size, ...props }: SvgProps & { size: number }) => (
  <Svg width={size ?? 50} viewBox="0 0 375 375" height={size ?? 50} {...props}>
    <Defs>
      <ClipPath id="a">
        <Path d="M67.883 8.285h239.234V366H67.883Zm0 0" />
      </ClipPath>
      <ClipPath id="b">
        <Path d="M307.117 45.785v282.508c0 20.71-16.793 37.5-37.5 37.5H105.383c-20.707 0-37.5-16.79-37.5-37.5V45.785c0-20.71 16.793-37.5 37.5-37.5h164.234c20.707 0 37.5 16.79 37.5 37.5m0 0" />
      </ClipPath>
      <ClipPath id="d">
        <Path d="M.883.285h239.234V358H.883Zm0 0" />
      </ClipPath>
      <ClipPath id="e">
        <Path d="M240.117 37.785v282.508c0 20.71-16.793 37.5-37.5 37.5H38.383c-20.707 0-37.5-16.79-37.5-37.5V37.785c0-20.71 16.793-37.5 37.5-37.5h164.234c20.707 0 37.5 16.79 37.5 37.5m0 0" />
      </ClipPath>
      <ClipPath id="c">
        <Path d="M0 0h241v358H0z" />
      </ClipPath>
      <ClipPath id="f">
        <Path d="M146.004 28.195H229v21.16h-82.996Zm0 0" />
      </ClipPath>
      <ClipPath id="g">
        <Path d="M228.996 38.773a10.58 10.58 0 0 1-10.582 10.582h-61.828a10.585 10.585 0 0 1-10.582-10.582 10.58 10.58 0 0 1 10.582-10.578h61.828a10.58 10.58 0 0 1 10.582 10.578m0 0" />
      </ClipPath>
      <ClipPath id="i">
        <Path d="M.004.195H83v21.16H.004Zm0 0" />
      </ClipPath>
      <ClipPath id="j">
        <Path d="M82.996 10.773a10.58 10.58 0 0 1-10.582 10.582H10.586A10.585 10.585 0 0 1 .004 10.773 10.58 10.58 0 0 1 10.586.195h61.828a10.58 10.58 0 0 1 10.582 10.578m0 0" />
      </ClipPath>
      <ClipPath id="h">
        <Path d="M0 0h83v22H0z" />
      </ClipPath>
      <ClipPath id="k">
        <Path d="M67.883 110.09h239.234v8.941H67.883Zm0 0" />
      </ClipPath>
      <ClipPath id="m">
        <Path d="M.883.09h239.234v8.94H.883Zm0 0" />
      </ClipPath>
      <ClipPath id="l">
        <Path d="M0 0h241v10H0z" />
      </ClipPath>
      <ClipPath id="n">
        <Path d="M59.41 114.559h256.22v18.535H59.41Zm0 0" />
      </ClipPath>
      <ClipPath id="o">
        <Path d="M315.59 120.559v6.535c0 3.312-2.688 6-6 6H65.41c-3.312 0-6-2.688-6-6v-6.535c0-3.313 2.688-6 6-6h244.18c3.312 0 6 2.687 6 6m0 0" />
      </ClipPath>
      <ClipPath id="q">
        <Path d="M.41.559h256.192v18.535H.41Zm0 0" />
      </ClipPath>
      <ClipPath id="r">
        <Path d="M256.59 6.559v6.535c0 3.312-2.688 6-6 6H6.41c-3.312 0-6-2.688-6-6V6.559c0-3.313 2.688-6 6-6h244.18c3.312 0 6 2.687 6 6m0 0" />
      </ClipPath>
      <ClipPath id="p">
        <Path d="M0 0h257v20H0z" />
      </ClipPath>
      <ClipPath id="s">
        <Path d="M67.883 252.012h239.234v8.941H67.883Zm0 0" />
      </ClipPath>
      <ClipPath id="u">
        <Path d="M.883.012h239.234v8.941H.883Zm0 0" />
      </ClipPath>
      <ClipPath id="t">
        <Path d="M0 0h241v9H0z" />
      </ClipPath>
      <ClipPath id="v">
        <Path d="M59.41 256.48h256.22v18.536H59.41Zm0 0" />
      </ClipPath>
      <ClipPath id="w">
        <Path d="M315.59 262.48v6.536c0 3.312-2.688 6-6 6H65.41c-3.312 0-6-2.688-6-6v-6.536c0-3.312 2.688-6 6-6h244.18c3.312 0 6 2.688 6 6m0 0" />
      </ClipPath>
      <ClipPath id="y">
        <Path d="M.41.48h256.192v18.536H.41Zm0 0" />
      </ClipPath>
      <ClipPath id="z">
        <Path d="M256.59 6.48v6.536c0 3.312-2.688 6-6 6H6.41c-3.312 0-6-2.688-6-6V6.48c0-3.312 2.688-6 6-6h244.18c3.312 0 6 2.688 6 6m0 0" />
      </ClipPath>
      <ClipPath id="x">
        <Path d="M0 0h257v20H0z" />
      </ClipPath>
      <ClipPath id="A">
        <Path d="M67.883 329.184h239.234v8.945H67.883Zm0 0" />
      </ClipPath>
      <ClipPath id="C">
        <Path d="M.883.184h239.234v8.945H.883Zm0 0" />
      </ClipPath>
      <ClipPath id="B">
        <Path d="M0 0h241v10H0z" />
      </ClipPath>
      <ClipPath id="D">
        <Path d="M67.883 333.656h239.234v4.473H67.883Zm0 0" />
      </ClipPath>
      <ClipPath id="F">
        <Path d="M.883.656h239.234V5.13H.883Zm0 0" />
      </ClipPath>
      <ClipPath id="E">
        <Path d="M0 0h241v6H0z" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#a)">
      <G clipPath="url(#b)">
        <G clipPath="url(#c)" transform="translate(67 8)">
          <G clipPath="url(#d)">
            <G clipPath="url(#e)">
              <Path d="M.883.285h239.234v357.91H.883Zm0 0" />
            </G>
          </G>
        </G>
      </G>
    </G>
    <G clipPath="url(#f)">
      <G clipPath="url(#g)">
        <G clipPath="url(#h)" transform="translate(146 28)">
          <G clipPath="url(#i)">
            <G clipPath="url(#j)">
              <Path fill="#fff" d="M.004.195h82.988v21.16H.004Zm0 0" />
            </G>
          </G>
        </G>
      </G>
    </G>
    <G clipPath="url(#k)">
      <G clipPath="url(#l)" transform="translate(67 110)">
        <G clipPath="url(#m)">
          <Path fill="#fff" d="M.883.09h239.234v8.94H.883Zm0 0" />
        </G>
      </G>
    </G>
    <G clipPath="url(#n)">
      <G clipPath="url(#o)">
        <G clipPath="url(#p)" transform="translate(59 114)">
          <G clipPath="url(#q)">
            <G clipPath="url(#r)">
              <Path d="M.41.559h256.145v18.535H.41Zm0 0" />
            </G>
          </G>
        </G>
      </G>
    </G>
    <G clipPath="url(#s)">
      <G clipPath="url(#t)" transform="translate(67 252)">
        <G clipPath="url(#u)">
          <Path fill="#fff" d="M.883.012h239.234v8.941H.883Zm0 0" />
        </G>
      </G>
    </G>
    <G clipPath="url(#v)">
      <G clipPath="url(#w)">
        <G clipPath="url(#x)" transform="translate(59 256)">
          <G clipPath="url(#y)">
            <G clipPath="url(#z)">
              <Path d="M.41.48h256.145v18.536H.41Zm0 0" />
            </G>
          </G>
        </G>
      </G>
    </G>
    <G clipPath="url(#A)">
      <G clipPath="url(#B)" transform="translate(67 329)">
        <G clipPath="url(#C)">
          <Path fill="#fff" d="M.883.184h239.234v8.945H.883Zm0 0" />
        </G>
      </G>
    </G>
    <G clipPath="url(#D)">
      <G clipPath="url(#E)" transform="translate(67 333)">
        <G clipPath="url(#F)">
          <Path d="M.883.656h239.234V5.13H.883Zm0 0" />
        </G>
      </G>
    </G>
  </Svg>
);
export default KegEmpty;
