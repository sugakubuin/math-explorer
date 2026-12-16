import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function SphericalCoordinates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.2 の円柱座標は軸対称な問題に適していました。本節では、点対称（球対称）な問題に適した球座標を扱います。手順は §2.2 と同じですが、基底ベクトルの発散・回転を求めるために、Chapter 1 の恒等式をより巧みに使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球座標の設定</h2>

            <p>
                球座標では、原点からの距離と2つの角度で点を表します。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (球座標)">
                <p><InlineMath math="D = \{(r, \phi, \theta) \mid r > 0,\ 0 < \phi < \pi,\ 0 < \theta < 2\pi\}" /> 上で</p>
                <BlockMath math="x = r\sin\phi\cos\theta, \quad y = r\sin\phi\sin\theta, \quad z = r\cos\phi" />
                <p className="mt-2">と定める座標系を<b>球座標（空間極座標、spherical coordinates）</b>という。<InlineMath math="r" /> は原点からの距離、<InlineMath math="\phi" /> は正の <InlineMath math="z" /> 軸から測った角で<b>天頂角（zenith angle）</b>、<InlineMath math="\theta" /> は <InlineMath math="xy" /> 平面への射影が正の <InlineMath math="x" /> 軸となす角で<b>方位角（azimuth）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (球座標への変換)">
                <p>点 <InlineMath math="(1, 1, \sqrt{2})" /> では <InlineMath math="r = \sqrt{1 + 1 + 2} = 2" />、<InlineMath math="\cos\phi = \sqrt{2}/2" /> より <InlineMath math="\phi = \pi/4" /> である。<InlineMath math="r\sin\phi = \sqrt{2}" /> なので <InlineMath math="\cos\theta = 1/\sqrt{2}" />、<InlineMath math="\sin\theta = 1/\sqrt{2}" /> となり <InlineMath math="\theta = \pi/4" /> である。よって球座標は <InlineMath math="(2, \pi/4, \pi/4)" /> である。</p>

            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>球座標。点 <InlineMath math="(1,1,\sqrt{2})" /> は、<InlineMath math="r=2" />、<InlineMath math="\phi=\pi/4" />、<InlineMath math="\theta=\pi/4" /> を座標にもつ。</>}>
                <Fig2_3_1 />
            </Figure>

            <p>
                球座標の基底を計算します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (球座標の基底)">
                <p>球座標のラメ係数は <InlineMath math="h_r = 1" />、<InlineMath math="h_\phi = r" />、<InlineMath math="h_\theta = r\sin\phi" /> であり、単位基底ベクトル</p>
                <BlockMath math="\begin{aligned} \hat{\mathbf{e}}_r &= (\sin\phi\cos\theta, \sin\phi\sin\theta, \cos\phi), \\ \hat{\mathbf{e}}_\phi &= (\cos\phi\cos\theta, \cos\phi\sin\theta, -\sin\phi), \\ \hat{\mathbf{e}}_\theta &= (-\sin\theta, \cos\theta, 0) \end{aligned}" />
                <p className="mt-2">は、この順序 <InlineMath math="(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\phi, \hat{\mathbf{e}}_\theta)" /> で右手系の正規直交基底をなす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{r} = (r\sin\phi\cos\theta, r\sin\phi\sin\theta, r\cos\phi)" /> を偏微分すると</p>
                <BlockMath math="\begin{aligned} \frac{\partial\mathbf{r}}{\partial r} &= \hat{\mathbf{e}}_r, \\ \frac{\partial\mathbf{r}}{\partial\phi} &= r(\cos\phi\cos\theta, \cos\phi\sin\theta, -\sin\phi), \\ \frac{\partial\mathbf{r}}{\partial\theta} &= r\sin\phi(-\sin\theta, \cos\theta, 0) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\hat{\mathbf{e}}_r" />、<InlineMath math="\hat{\mathbf{e}}_\phi" /> の大きさの2乗はいずれも <InlineMath math="\sin^2 + \cos^2 = 1" /> の形になり、<InlineMath math="\hat{\mathbf{e}}_\theta" /> の大きさも <InlineMath math="1" /> である。<InlineMath math="0 < \phi < \pi" /> より <InlineMath math="\sin\phi > 0" /> なので、ラメ係数は <InlineMath math="1, r, r\sin\phi" /> である。内積は</p>
                <BlockMath math="\hat{\mathbf{e}}_r \cdot \hat{\mathbf{e}}_\phi = \sin\phi\cos\phi(\cos^2\theta + \sin^2\theta) - \cos\phi\sin\phi = 0" />
                <p className="mt-2">であり、<InlineMath math="\hat{\mathbf{e}}_r \cdot \hat{\mathbf{e}}_\theta = \sin\phi(-\cos\theta\sin\theta + \sin\theta\cos\theta) = 0" />、<InlineMath math="\hat{\mathbf{e}}_\phi \cdot \hat{\mathbf{e}}_\theta = 0" /> も同様である。外積 <InlineMath math="\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\phi" /> の各成分は</p>
                <BlockMath math="\begin{aligned} &(-\sin^2\phi\sin\theta - \cos^2\phi\sin\theta, \\ &\quad \cos^2\phi\cos\theta + \sin^2\phi\cos\theta, \\ &\quad \sin\phi\cos\phi\cos\theta\sin\theta \\ &\qquad - \sin\phi\cos\phi\sin\theta\cos\theta) \\ &= (-\sin\theta, \cos\theta, 0) \end{aligned}" />
                <p className="mt-2">となり <InlineMath math="\hat{\mathbf{e}}_\theta" /> に等しいので、右手系である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ラメ係数の積は <InlineMath math="r^2\sin\phi" /> なので、体積要素は <InlineMath math="dV = r^2\sin\phi\,dr\,d\phi\,d\theta" /> です。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (球の体積)">
                <p>半径 <InlineMath math="R" /> の球の体積は</p>
                <BlockMath math="\begin{aligned} \int_0^{2\pi}\int_0^\pi\int_0^R r^2\sin\phi\,dr\,d\phi\,d\theta &= \frac{R^3}{3} \cdot [-\cos\phi]_0^\pi \cdot 2\pi \\ &= \frac{R^3}{3} \cdot 2 \cdot 2\pi = \frac{4\pi R^3}{3} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球座標は、点電荷の電場や球形の天体の重力のように、中心から見てどの向きも同じ問題に向いています。球対称な量は <InlineMath math="r" /> だけの関数になるので、3変数の問題が1変数の問題になります。なお、<InlineMath math="z" /> 軸の上では方位角が定まらないため、座標系の定義域から除かれています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配と発散</h2>

            <p>
                円柱座標と同様に、スカラー場を <InlineMath math="f(r, \phi, \theta)" />、ベクトル場を <InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\phi\hat{\mathbf{e}}_\phi + F_\theta\hat{\mathbf{e}}_\theta" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (球座標の勾配)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級スカラー場とすると、<InlineMath math="r > 0" />、<InlineMath math="0 < \phi < \pi" /> で</p>
                <BlockMath math="\nabla f = \frac{\partial f}{\partial r}\hat{\mathbf{e}}_r + \frac{1}{r}\frac{\partial f}{\partial\phi}\hat{\mathbf{e}}_\phi + \frac{1}{r\sin\phi}\frac{\partial f}{\partial\theta}\hat{\mathbf{e}}_\theta" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.2-2 の証明と同様に、連鎖律と Proposition 2.3-1 より</p>
                <BlockMath math="\begin{aligned} \frac{\partial f}{\partial r} &= \nabla f \cdot \hat{\mathbf{e}}_r, \quad \frac{\partial f}{\partial\phi} = r\,\nabla f \cdot \hat{\mathbf{e}}_\phi, \\ \frac{\partial f}{\partial\theta} &= r\sin\phi\,\nabla f \cdot \hat{\mathbf{e}}_\theta \end{aligned}" />
                <p className="mt-2">である。これを正規直交基底による展開 <InlineMath math="\nabla f = \sum (\nabla f \cdot \hat{\mathbf{e}}_i)\hat{\mathbf{e}}_i" /> に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                球対称な関数の勾配は、動径方向の成分だけをもちます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-3 (<InlineMath math="1/r" /> の勾配)</span>}>
                <p><InlineMath math="f = 1/r" /> とすると、Proposition 2.3-2 より <InlineMath math="\nabla(1/r) = -\hat{\mathbf{e}}_r/r^2" /> である。直交座標では <InlineMath math="\nabla r = \mathbf{r}/r" />（Example 1.4-4）と連鎖律より <InlineMath math="\nabla(1/r) = -\mathbf{r}/r^3" /> であり、<InlineMath math="\hat{\mathbf{e}}_r = \mathbf{r}/r" /> なのでこれは <InlineMath math="-\hat{\mathbf{e}}_r/r^2" /> に一致する。同様に <InlineMath math="\nabla\phi = \hat{\mathbf{e}}_\phi/r" />、<InlineMath math="\nabla\theta = \hat{\mathbf{e}}_\theta/(r\sin\phi)" /> である。</p>

            </ContentBox>

            <p>
                発散の公式には、3つの基底ベクトルの発散が必要です。<InlineMath math="\hat{\mathbf{e}}_\phi" /> の発散は直接計算すると手間がかかるので、外積の発散公式を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (球座標の発散)">
                <p><InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\phi\hat{\mathbf{e}}_\phi + F_\theta\hat{\mathbf{e}}_\theta" /> を <InlineMath math="C^1" /> 級ベクトル場とすると、<InlineMath math="r > 0" />、<InlineMath math="0 < \phi < \pi" /> で</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,\mathbf{F} &= \frac{1}{r^2}\frac{\partial(r^2 F_r)}{\partial r} + \frac{1}{r\sin\phi}\frac{\partial(\sin\phi\,F_\phi)}{\partial\phi} \\ &\quad + \frac{1}{r\sin\phi}\frac{\partial F_\theta}{\partial\theta} \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基底ベクトルの発散を求める。<InlineMath math="\hat{\mathbf{e}}_r = \mathbf{r}/r" /> なので、Example 1.4-4（<InlineMath math="n = -1" />）より <InlineMath math="\mathrm{div}\,\hat{\mathbf{e}}_r = 2/r" /> である。<InlineMath math="\hat{\mathbf{e}}_\theta = (-\sin\theta, \cos\theta, 0)" /> は円柱座標の <InlineMath math="\hat{\mathbf{e}}_\theta" /> と同じベクトル場なので、Proposition 2.2-3 の証明より <InlineMath math="\mathrm{div}\,\hat{\mathbf{e}}_\theta = 0" /> であり、Proposition 2.2-4 の証明より <InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_z/\rho" /> である。ここで <InlineMath math="\rho = \sqrt{x^2 + y^2} = r\sin\phi" /> は <InlineMath math="z" /> 軸からの距離である。<InlineMath math="\hat{\mathbf{e}}_z" /> を球座標の基底で展開すると、内積を計算して</p>
                <BlockMath math="\hat{\mathbf{e}}_z = \cos\phi\,\hat{\mathbf{e}}_r - \sin\phi\,\hat{\mathbf{e}}_\phi" />
                <p className="mt-2">なので、<InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_\theta = (\cos\phi\,\hat{\mathbf{e}}_r - \sin\phi\,\hat{\mathbf{e}}_\phi)/(r\sin\phi)" /> である。右手系より <InlineMath math="\hat{\mathbf{e}}_\phi = \hat{\mathbf{e}}_\theta \times \hat{\mathbf{e}}_r" /> であり、<InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_r = \mathrm{rot}\,\nabla r = \mathbf{0}" /> なので、Proposition 1.4-4 (1) より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,\hat{\mathbf{e}}_\phi &= \hat{\mathbf{e}}_r \cdot \mathrm{rot}\,\hat{\mathbf{e}}_\theta - \hat{\mathbf{e}}_\theta \cdot \mathrm{rot}\,\hat{\mathbf{e}}_r \\ &= \frac{\cos\phi}{r\sin\phi} \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">Proposition 1.4-3 (2) と Proposition 2.3-2 より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(F_r\hat{\mathbf{e}}_r) &= \frac{2F_r}{r} + \frac{\partial F_r}{\partial r} \\ &= \frac{1}{r^2}\frac{\partial(r^2 F_r)}{\partial r}, \\ \mathrm{div}(F_\phi\hat{\mathbf{e}}_\phi) &= \frac{\cos\phi}{r\sin\phi}F_\phi + \frac{1}{r}\frac{\partial F_\phi}{\partial\phi} \\ &= \frac{1}{r\sin\phi}\frac{\partial(\sin\phi\,F_\phi)}{\partial\phi} \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="\mathrm{div}(F_\theta\hat{\mathbf{e}}_\theta) = (1/(r\sin\phi))\,\partial F_\theta/\partial\theta" /> である。これらを加えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                球対称な場で公式を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (球対称な場の発散)">
                <p>(1) <InlineMath math="\mathbf{r} = r\hat{\mathbf{e}}_r" /> では <InlineMath math="F_r = r" /> なので、<InlineMath math="\mathrm{div}\,\mathbf{r} = (1/r^2)\,\partial(r^3)/\partial r = 3" /> であり、Example 1.2-2 (1) と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="\hat{\mathbf{e}}_r/r^2 = \mathbf{r}/r^3" /> では <InlineMath math="r^2 F_r = 1" /> なので発散は <InlineMath math="0" /> であり、Example 1.2-3 と一致する。直交座標では商の微分を繰り返す必要があったが、球座標では1行で済む。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">発散の公式では、半径方向の項に <InlineMath math="r^2F_r" /> という組が現れます。半径 <InlineMath math="r" /> の球面の面積が <InlineMath math="r^2" /> に比例することに対応しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">回転とラプラシアン</h2>

            <p>
                回転の公式では、基底ベクトルを座標関数の勾配で表す工夫が役に立ちます。Example 2.3-3 より <InlineMath math="\hat{\mathbf{e}}_r = \nabla r" />、<InlineMath math="\hat{\mathbf{e}}_\phi = r\nabla\phi" />、<InlineMath math="\hat{\mathbf{e}}_\theta = r\sin\phi\,\nabla\theta" /> です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-4 (球座標の回転)">
                <p><InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\phi\hat{\mathbf{e}}_\phi + F_\theta\hat{\mathbf{e}}_\theta" /> を <InlineMath math="C^1" /> 級ベクトル場とすると、<InlineMath math="r > 0" />、<InlineMath math="0 < \phi < \pi" /> で</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{F} &= \frac{1}{r\sin\phi}\left(\frac{\partial(\sin\phi\,F_\theta)}{\partial\phi} - \frac{\partial F_\phi}{\partial\theta}\right)\hat{\mathbf{e}}_r \\ &\quad + \frac{1}{r}\left(\frac{1}{\sin\phi}\frac{\partial F_r}{\partial\theta} - \frac{\partial(rF_\theta)}{\partial r}\right)\hat{\mathbf{e}}_\phi \\ &\quad + \frac{1}{r}\left(\frac{\partial(rF_\phi)}{\partial r} - \frac{\partial F_r}{\partial\phi}\right)\hat{\mathbf{e}}_\theta \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基底ベクトルの回転を求める。Theorem 1.4-1 より <InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_r = \mathrm{rot}\,\nabla r = \mathbf{0}" /> である。Proposition 1.4-3 (3) と Theorem 1.4-1 より</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}\,\hat{\mathbf{e}}_\phi &= \mathrm{rot}(r\nabla\phi) = \nabla r \times \nabla\phi \\ &= \frac{1}{r}\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\phi = \frac{1}{r}\hat{\mathbf{e}}_\theta \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_\theta = (\cos\phi\,\hat{\mathbf{e}}_r - \sin\phi\,\hat{\mathbf{e}}_\phi)/(r\sin\phi)" /> は Proposition 2.3-3 の証明で求めた。</p>
                <p className="mt-2">右手系の外積関係 <InlineMath math="\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\phi = \hat{\mathbf{e}}_\theta" />、<InlineMath math="\hat{\mathbf{e}}_\phi \times \hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_r" />、<InlineMath math="\hat{\mathbf{e}}_\theta \times \hat{\mathbf{e}}_r = \hat{\mathbf{e}}_\phi" /> と Proposition 2.3-2 を用いると</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}(F_r\hat{\mathbf{e}}_r) &= \nabla F_r \times \hat{\mathbf{e}}_r \\ &= -\frac{1}{r}\frac{\partial F_r}{\partial\phi}\hat{\mathbf{e}}_\theta + \frac{1}{r\sin\phi}\frac{\partial F_r}{\partial\theta}\hat{\mathbf{e}}_\phi \end{aligned}" />
                <BlockMath math="\begin{aligned} \mathrm{rot}(F_\phi\hat{\mathbf{e}}_\phi) &= \frac{F_\phi}{r}\hat{\mathbf{e}}_\theta \\ &\quad + \frac{\partial F_\phi}{\partial r}\hat{\mathbf{e}}_\theta - \frac{1}{r\sin\phi}\frac{\partial F_\phi}{\partial\theta}\hat{\mathbf{e}}_r \end{aligned}" />
                <BlockMath math="\begin{aligned} \mathrm{rot}(F_\theta\hat{\mathbf{e}}_\theta) &= \frac{F_\theta\cos\phi}{r\sin\phi}\hat{\mathbf{e}}_r \\ &\quad - \frac{F_\theta}{r}\hat{\mathbf{e}}_\phi - \frac{\partial F_\theta}{\partial r}\hat{\mathbf{e}}_\phi \\ &\quad + \frac{1}{r}\frac{\partial F_\theta}{\partial\phi}\hat{\mathbf{e}}_r \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\hat{\mathbf{e}}_r" /> の係数を集めると <InlineMath math="(1/(r\sin\phi))(\cos\phi\,F_\theta + \sin\phi\,\partial F_\theta/\partial\phi - \partial F_\phi/\partial\theta)" /> となり、これは主張の第1項である。<InlineMath math="\hat{\mathbf{e}}_\phi" />、<InlineMath math="\hat{\mathbf{e}}_\theta" /> の係数も同様にまとめると主張の形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="z" /> 軸まわりの回転流で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-5 (回る流れの回転（球座標）)">
                <p><InlineMath math="\mathbf{F} = (-y, x, 0)" /> は、<InlineMath math="\rho = r\sin\phi" /> を用いて <InlineMath math="\rho\,(-\sin\theta, \cos\theta, 0) = r\sin\phi\,\hat{\mathbf{e}}_\theta" /> と書ける。<InlineMath math="F_\theta = r\sin\phi" />、<InlineMath math="F_r = F_\phi = 0" /> を Proposition 2.3-4 に代入すると</p>
                <BlockMath math="\begin{aligned} \frac{1}{r\sin\phi}\frac{\partial(r\sin^2\phi)}{\partial\phi} &= 2\cos\phi, \\ -\frac{1}{r}\frac{\partial(r^2\sin\phi)}{\partial r} &= -2\sin\phi \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="\mathrm{rot}\,\mathbf{F} = 2(\cos\phi\,\hat{\mathbf{e}}_r - \sin\phi\,\hat{\mathbf{e}}_\phi) = 2\hat{\mathbf{e}}_z" /> であり、Example 2.2-5 と一致する。</p>

            </ContentBox>

            <p>
                最後に、球座標のラプラシアンです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-5 (球座標のラプラシアン)">
                <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級スカラー場とすると、<InlineMath math="r > 0" />、<InlineMath math="0 < \phi < \pi" /> で</p>
                <BlockMath math="\begin{aligned} \Delta f &= \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right) + \frac{1}{r^2\sin\phi}\frac{\partial}{\partial\phi}\left(\sin\phi\frac{\partial f}{\partial\phi}\right) \\ &\quad + \frac{1}{r^2\sin^2\phi}\frac{\partial^2 f}{\partial\theta^2} \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.3-2 より <InlineMath math="\nabla f" /> の成分は <InlineMath math="F_r = \partial f/\partial r" />、<InlineMath math="F_\phi = (1/r)\,\partial f/\partial\phi" />、<InlineMath math="F_\theta = (1/(r\sin\phi))\,\partial f/\partial\theta" /> であり、いずれも <InlineMath math="C^1" /> 級である。これを Proposition 2.3-3 に代入すると、第2項は <InlineMath math="(1/(r\sin\phi))\,\partial(\sin\phi \cdot (1/r)\,\partial f/\partial\phi)/\partial\phi" />、第3項は <InlineMath math="(1/(r\sin\phi))\,\partial((1/(r\sin\phi))\,\partial f/\partial\theta)/\partial\theta" /> となる。<InlineMath math="r" /> と <InlineMath math="\sin\phi" /> はそれぞれ <InlineMath math="\phi" />、<InlineMath math="\theta" /> による微分の外に出せるので、主張の形を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                球対称な関数に対しては、ラプラシアンは常微分作用素になります。
            </p>

            <ContentBox type="example" title="Example 2.3-6 (球対称な調和関数)">
                <p><InlineMath math="f = f(r)" /> が <InlineMath math="r" /> だけの <InlineMath math="C^2" /> 級関数ならば、Proposition 2.3-5 の第2・第3項は消え</p>
                <BlockMath math="\Delta f = \frac{1}{r^2}(r^2 f')' = f'' + \frac{2}{r}f'" />
                <p className="mt-2">である。<InlineMath math="r > 0" /> で <InlineMath math="\Delta f = 0" /> とすると <InlineMath math="(r^2 f')' = 0" /> なので <InlineMath math="r^2 f' = -A" />（<InlineMath math="A" /> は定数）であり、<InlineMath math="f' = -A/r^2" /> を積分して <InlineMath math="f = A/r + B" />（<InlineMath math="B" /> は定数）を得る。逆にこの形の関数は調和関数である。したがって <InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上の球対称な調和関数は <InlineMath math="A/r + B" /> に限る。<InlineMath math="1/r" /> は重力ポテンシャルやクーロンポテンシャルの形である。</p>

            </ContentBox>

            <p>
                球座標の記号には、分野によって異なる流儀があります。
            </p>

            <ContentBox type="remark" title="角度の記号の流儀">
                <p>本トピックでは天頂角を <InlineMath math="\phi" />、方位角を <InlineMath math="\theta" /> と書き、2変数の極座標の <InlineMath math="\theta" /> と方位角の記号をそろえています。これは数学の教科書に多い流儀です。一方、物理学では天頂角を <InlineMath math="\theta" />、方位角を <InlineMath math="\phi" /> と書くことが多く、そのときは公式の <InlineMath math="\phi" /> と <InlineMath math="\theta" /> がすべて入れ替わります。文献を読むときは、まずどちらの流儀かを確認してください。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「極座標系（球座標）」の内容を、次にまとめます。続く §2.4 では「一般直交曲線座標系での公式」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球座標 <InlineMath math="(r, \phi, \theta)" /> のラメ係数は <InlineMath math="1, r, r\sin\phi" />、体積要素は <InlineMath math="r^2\sin\phi\,dr\,d\phi\,d\theta" /> である。</li>
                    <li>勾配は <InlineMath math="\nabla f = f_r\hat{\mathbf{e}}_r + (1/r)f_\phi\hat{\mathbf{e}}_\phi + (1/(r\sin\phi))f_\theta\hat{\mathbf{e}}_\theta" /> である。</li>
                    <li>基底を <InlineMath math="\hat{\mathbf{e}}_r = \nabla r" />、<InlineMath math="\hat{\mathbf{e}}_\phi = r\nabla\phi" />、<InlineMath math="\hat{\mathbf{e}}_\theta = r\sin\phi\,\nabla\theta" /> と書くと、恒等式と積の微分公式から基底の発散・回転が求まり、発散・回転・ラプラシアンの公式が導かれる。</li>
                    <li>球対称な調和関数は <InlineMath math="A/r + B" /> に限る。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
