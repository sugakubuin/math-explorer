import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function CylindricalCoordinates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.1 の一般論を、最も身近な曲線座標系である円柱座標に適用します。本節では、円柱座標での勾配・発散・回転・ラプラシアンの公式を Chapter 1 の積の微分公式から導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円柱座標の設定</h2>

            <p>
                円柱座標は、平面極座標に高さ <InlineMath math="z" /> を付け加えたものです。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (円柱座標)">
                <p><InlineMath math="D = \{(r, \theta, z) \mid r > 0,\ 0 < \theta < 2\pi,\ z \in \mathbb{R}\}" /> 上で</p>
                <BlockMath math="x = r\cos\theta, \quad y = r\sin\theta, \quad z = z" />
                <p className="mt-2">と定める座標系を<b>円柱座標（cylindrical coordinates）</b>という。<InlineMath math="r = \sqrt{x^2 + y^2}" /> は <InlineMath math="z" /> 軸からの距離である。<InlineMath math="\theta" /> の範囲は、必要に応じて長さ <InlineMath math="2\pi" /> の別の開区間に取り替えてよい。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (円柱座標への変換)">
                <p>点 <InlineMath math="(1, 1, 2)" /> では <InlineMath math="r = \sqrt{1 + 1} = \sqrt{2}" />、<InlineMath math="\cos\theta = 1/\sqrt{2}" />、<InlineMath math="\sin\theta = 1/\sqrt{2}" /> より <InlineMath math="\theta = \pi/4" /> なので、円柱座標は <InlineMath math="(\sqrt{2}, \pi/4, 2)" /> である。逆に <InlineMath math="(\sqrt{2}\cos(\pi/4), \sqrt{2}\sin(\pi/4), 2) = (1, 1, 2)" /> となって元に戻る。</p>

            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>円柱座標。点 <InlineMath math="(1,1,2)" /> は、<InlineMath math="\sqrt{2}" />、<InlineMath math="\pi/4" />、<InlineMath math="2" /> を座標にもつ。</>}>
                <Fig2_2_1 />
            </Figure>

            <p>
                円柱座標の自然基底とラメ係数を計算します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (円柱座標の基底)">
                <p>円柱座標のラメ係数は <InlineMath math="h_r = 1" />、<InlineMath math="h_\theta = r" />、<InlineMath math="h_z = 1" /> であり、単位基底ベクトル</p>
                <BlockMath math="\begin{aligned} \hat{\mathbf{e}}_r &= (\cos\theta, \sin\theta, 0), \\ \hat{\mathbf{e}}_\theta &= (-\sin\theta, \cos\theta, 0), \\ \hat{\mathbf{e}}_z &= (0, 0, 1) \end{aligned}" />
                <p className="mt-2">は右手系の正規直交基底をなす。さらに</p>
                <BlockMath math="\frac{\partial\hat{\mathbf{e}}_r}{\partial\theta} = \hat{\mathbf{e}}_\theta, \quad \frac{\partial\hat{\mathbf{e}}_\theta}{\partial\theta} = -\hat{\mathbf{e}}_r" />
                <p className="mt-2">であり、それ以外の基底ベクトルの <InlineMath math="r, \theta, z" /> による偏導関数はすべて <InlineMath math="\mathbf{0}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{r} = (r\cos\theta, r\sin\theta, z)" /> を偏微分すると</p>
                <BlockMath math="\begin{aligned} \frac{\partial\mathbf{r}}{\partial r} &= (\cos\theta, \sin\theta, 0), \\ \frac{\partial\mathbf{r}}{\partial\theta} &= (-r\sin\theta, r\cos\theta, 0), \\ \frac{\partial\mathbf{r}}{\partial z} &= (0, 0, 1) \end{aligned}" />
                <p className="mt-2">であり、大きさはそれぞれ <InlineMath math="1, r, 1" /> である。これらで割ると上の単位基底ベクトルを得る。<InlineMath math="\hat{\mathbf{e}}_r \cdot \hat{\mathbf{e}}_\theta = -\cos\theta\sin\theta + \sin\theta\cos\theta = 0" /> であり、<InlineMath math="\hat{\mathbf{e}}_z" /> が他の2つと直交することは第3成分を見ればわかる。外積は</p>
                <BlockMath math="\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\theta = (0, 0, \cos^2\theta + \sin^2\theta) = \hat{\mathbf{e}}_z" />
                <p className="mt-2">なので右手系である。基底ベクトルは <InlineMath math="r" /> と <InlineMath math="z" /> を含まないので、それらによる偏導関数は <InlineMath math="\mathbf{0}" /> である。<InlineMath math="\theta" /> で微分すると <InlineMath math="\partial\hat{\mathbf{e}}_r/\partial\theta = (-\sin\theta, \cos\theta, 0) = \hat{\mathbf{e}}_\theta" />、<InlineMath math="\partial\hat{\mathbf{e}}_\theta/\partial\theta = (-\cos\theta, -\sin\theta, 0) = -\hat{\mathbf{e}}_r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ラメ係数の積は <InlineMath math="h_r h_\theta h_z = r" /> なので、Proposition 2.1-1 より体積要素は <InlineMath math="dV = r\,dr\,d\theta\,dz" /> です。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (円柱の体積)">
                <p>半径 <InlineMath math="R" />、高さ <InlineMath math="H" /> の円柱 <InlineMath math="\{x^2 + y^2 \le R^2,\ 0 \le z \le H\}" /> の体積は、円柱座標で</p>
                <BlockMath math="\int_0^H \int_0^{2\pi} \int_0^R r\,dr\,d\theta\,dz = H \cdot 2\pi \cdot \frac{R^2}{2} = \pi R^2 H" />
                <p className="mt-2">と計算できる。<InlineMath math="z" /> 軸（<InlineMath math="r = 0" />）は体積 <InlineMath math="0" /> の集合なので、積分の値には影響しない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円柱座標は、直線状の導線のまわりの場や、円形の管の中の流れのように、1つの軸のまわりで同じ形をもつ問題に向いています。このような問題では未知の関数が <InlineMath math="r" /> だけに依存することが多く、偏微分の式が常微分の式に簡単化されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配と発散</h2>

            <p>
                以下では、スカラー場 <InlineMath math="f" /> を円柱座標の関数とみて <InlineMath math="f(r, \theta, z)" /> と書き、ベクトル場を <InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\theta\hat{\mathbf{e}}_\theta + F_z\hat{\mathbf{e}}_z" /> と単位基底で展開します。<InlineMath math="F_r = \mathbf{F} \cdot \hat{\mathbf{e}}_r" /> などが成分です。まず勾配の公式です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (円柱座標の勾配)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級スカラー場とすると、<InlineMath math="r > 0" /> で</p>
                <BlockMath math="\nabla f = \frac{\partial f}{\partial r}\hat{\mathbf{e}}_r + \frac{1}{r}\frac{\partial f}{\partial\theta}\hat{\mathbf{e}}_\theta + \frac{\partial f}{\partial z}\hat{\mathbf{e}}_z" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(r\cos\theta, r\sin\theta, z)" /> を <InlineMath math="r, \theta, z" /> で偏微分すると、連鎖律より</p>
                <BlockMath math="\begin{aligned} \frac{\partial f}{\partial r} &= \nabla f \cdot \frac{\partial\mathbf{r}}{\partial r} = \nabla f \cdot \hat{\mathbf{e}}_r, \\ \frac{\partial f}{\partial\theta} &= \nabla f \cdot \frac{\partial\mathbf{r}}{\partial\theta} = r\,\nabla f \cdot \hat{\mathbf{e}}_\theta, \\ \frac{\partial f}{\partial z} &= \nabla f \cdot \hat{\mathbf{e}}_z \end{aligned}" />
                <p className="mt-2">である。正規直交基底による展開 <InlineMath math="\nabla f = (\nabla f \cdot \hat{\mathbf{e}}_r)\hat{\mathbf{e}}_r + (\nabla f \cdot \hat{\mathbf{e}}_\theta)\hat{\mathbf{e}}_\theta + (\nabla f \cdot \hat{\mathbf{e}}_z)\hat{\mathbf{e}}_z" /> に代入すれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\theta" /> 方向の成分に <InlineMath math="1/r" /> がつくのは、<InlineMath math="\theta" /> が <InlineMath math="d\theta" /> だけ変わるとき点が動く距離が <InlineMath math="r\,d\theta" /> だからです。
            </p>

            <ContentBox type="example" title={<span>Example 2.2-3 (<InlineMath math="z" /> 軸からの距離の勾配)</span>}>
                <p><InlineMath math="f = r" /> とすると、Proposition 2.2-2 より <InlineMath math="\nabla r = \hat{\mathbf{e}}_r" /> である。直交座標で計算すると、<InlineMath math="r = \sqrt{x^2 + y^2}" /> より</p>
                <BlockMath math="\nabla r = \left(\frac{x}{r}, \frac{y}{r}, 0\right) = (\cos\theta, \sin\theta, 0) = \hat{\mathbf{e}}_r" />
                <p className="mt-2">となり一致する。同様に <InlineMath math="f = \theta" /> とすると <InlineMath math="\nabla\theta = \hat{\mathbf{e}}_\theta/r" /> である。</p>

            </ContentBox>

            <p>
                発散の公式を導くには、基底ベクトル自身の発散が必要です。基底ベクトルは定数ではないので、その発散は一般に <InlineMath math="0" /> になりません。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (円柱座標の発散)">
                <p><InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\theta\hat{\mathbf{e}}_\theta + F_z\hat{\mathbf{e}}_z" /> を <InlineMath math="C^1" /> 級ベクトル場とすると、<InlineMath math="r > 0" /> で</p>
                <BlockMath math="\mathrm{div}\,\mathbf{F} = \frac{1}{r}\frac{\partial(rF_r)}{\partial r} + \frac{1}{r}\frac{\partial F_\theta}{\partial\theta} + \frac{\partial F_z}{\partial z}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず基底ベクトルの発散を直交座標で計算する。<InlineMath math="\hat{\mathbf{e}}_r = (x/r, y/r, 0)" /> であり、<InlineMath math="\partial r/\partial x = x/r" /> より <InlineMath math="\partial(x/r)/\partial x = 1/r - x^2/r^3" /> なので</p>
                <BlockMath math="\mathrm{div}\,\hat{\mathbf{e}}_r = \frac{1}{r} - \frac{x^2}{r^3} + \frac{1}{r} - \frac{y^2}{r^3} = \frac{2}{r} - \frac{x^2 + y^2}{r^3} = \frac{1}{r}" />
                <p className="mt-2">である。<InlineMath math="\hat{\mathbf{e}}_\theta = (-y/r, x/r, 0)" /> については <InlineMath math="\partial(-y/r)/\partial x = xy/r^3" />、<InlineMath math="\partial(x/r)/\partial y = -xy/r^3" /> なので <InlineMath math="\mathrm{div}\,\hat{\mathbf{e}}_\theta = 0" /> である。<InlineMath math="\hat{\mathbf{e}}_z" /> は定数なので発散は <InlineMath math="0" /> である。</p>
                <p className="mt-2">次に Proposition 1.4-3 (2) と Proposition 2.2-2 を使う。</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(F_r\hat{\mathbf{e}}_r) &= F_r\,\mathrm{div}\,\hat{\mathbf{e}}_r + \nabla F_r \cdot \hat{\mathbf{e}}_r \\ &= \frac{F_r}{r} + \frac{\partial F_r}{\partial r} = \frac{1}{r}\frac{\partial(rF_r)}{\partial r} \end{aligned}" />
                <p className="mt-2">であり、同様に <InlineMath math="\mathrm{div}(F_\theta\hat{\mathbf{e}}_\theta) = \nabla F_\theta \cdot \hat{\mathbf{e}}_\theta = (1/r)\,\partial F_\theta/\partial\theta" />、<InlineMath math="\mathrm{div}(F_z\hat{\mathbf{e}}_z) = \partial F_z/\partial z" /> である。これらを加えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="z" /> 軸から外向きの場と、<InlineMath math="z" /> 軸からの距離に反比例する場で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-4 (放射状の場の発散)">
                <p>(1) <InlineMath math="\mathbf{F} = r\hat{\mathbf{e}}_r = (x, y, 0)" /> では <InlineMath math="F_r = r" /> なので、<InlineMath math="\mathrm{div}\,\mathbf{F} = (1/r)\,\partial(r^2)/\partial r = 2" /> である。直交座標でも <InlineMath math="\mathrm{div}(x, y, 0) = 1 + 1 = 2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{G} = \hat{\mathbf{e}}_r/r = (x/r^2, y/r^2, 0)" /> では <InlineMath math="rG_r = 1" /> なので <InlineMath math="\mathrm{div}\,\mathbf{G} = 0" />（<InlineMath math="r > 0" />）である。直交座標でも <InlineMath math="\partial(x/r^2)/\partial x = 1/r^2 - 2x^2/r^4" /> より <InlineMath math="\mathrm{div}\,\mathbf{G} = 2/r^2 - 2(x^2 + y^2)/r^4 = 0" /> となる。<InlineMath math="\mathbf{G}" /> は <InlineMath math="z" /> 軸上に一様に分布した線電荷のつくる電場の形をしている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">発散の公式の半径方向の項には、<InlineMath math="rF_r" /> という組が現れます。半径が大きいほど側面の面積が広がることを、この因子 <InlineMath math="r" /> が反映しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">回転とラプラシアン</h2>

            <p>
                回転の公式も、基底ベクトルの回転を求めてから積の微分公式を使えば導けます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-4 (円柱座標の回転)">
                <p><InlineMath math="\mathbf{F} = F_r\hat{\mathbf{e}}_r + F_\theta\hat{\mathbf{e}}_\theta + F_z\hat{\mathbf{e}}_z" /> を <InlineMath math="C^1" /> 級ベクトル場とすると、<InlineMath math="r > 0" /> で</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{F} &= \left(\frac{1}{r}\frac{\partial F_z}{\partial\theta} - \frac{\partial F_\theta}{\partial z}\right)\hat{\mathbf{e}}_r \\ &\quad + \left(\frac{\partial F_r}{\partial z} - \frac{\partial F_z}{\partial r}\right)\hat{\mathbf{e}}_\theta \\ &\quad + \frac{1}{r}\left(\frac{\partial(rF_\theta)}{\partial r} - \frac{\partial F_r}{\partial\theta}\right)\hat{\mathbf{e}}_z \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 2.2-3 より <InlineMath math="\hat{\mathbf{e}}_r = \nabla r" /> なので、Theorem 1.4-1 より <InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_r = \mathbf{0}" /> である。<InlineMath math="\hat{\mathbf{e}}_\theta = (-y/r, x/r, 0)" /> の回転は、第1・第2成分が <InlineMath math="-\partial(x/r)/\partial z = 0" />、<InlineMath math="\partial(-y/r)/\partial z = 0" /> であり、第3成分が</p>
                <BlockMath math="\frac{\partial}{\partial x}\left(\frac{x}{r}\right) + \frac{\partial}{\partial y}\left(\frac{y}{r}\right) = \frac{1}{r} - \frac{x^2}{r^3} + \frac{1}{r} - \frac{y^2}{r^3} = \frac{1}{r}" />
                <p className="mt-2">なので <InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_z/r" /> である。<InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_z = \mathbf{0}" /> である。</p>
                <p className="mt-2">Proposition 1.4-3 (3) と Proposition 2.2-2 を用いる。右手系の関係 <InlineMath math="\hat{\mathbf{e}}_\theta \times \hat{\mathbf{e}}_r = -\hat{\mathbf{e}}_z" />、<InlineMath math="\hat{\mathbf{e}}_z \times \hat{\mathbf{e}}_r = \hat{\mathbf{e}}_\theta" /> などより</p>
                <BlockMath math="\mathrm{rot}(F_r\hat{\mathbf{e}}_r) = \nabla F_r \times \hat{\mathbf{e}}_r = -\frac{1}{r}\frac{\partial F_r}{\partial\theta}\hat{\mathbf{e}}_z + \frac{\partial F_r}{\partial z}\hat{\mathbf{e}}_\theta" />
                <BlockMath math="\begin{aligned} \mathrm{rot}(F_\theta\hat{\mathbf{e}}_\theta) &= \frac{F_\theta}{r}\hat{\mathbf{e}}_z \\ &\quad + \nabla F_\theta \times \hat{\mathbf{e}}_\theta \\ &= \frac{F_\theta}{r}\hat{\mathbf{e}}_z + \frac{\partial F_\theta}{\partial r}\hat{\mathbf{e}}_z - \frac{\partial F_\theta}{\partial z}\hat{\mathbf{e}}_r \end{aligned}" />
                <BlockMath math="\mathrm{rot}(F_z\hat{\mathbf{e}}_z) = \nabla F_z \times \hat{\mathbf{e}}_z = -\frac{\partial F_z}{\partial r}\hat{\mathbf{e}}_\theta + \frac{1}{r}\frac{\partial F_z}{\partial\theta}\hat{\mathbf{e}}_r" />
                <p className="mt-2">である。これらを加え、<InlineMath math="F_\theta/r + \partial F_\theta/\partial r = (1/r)\,\partial(rF_\theta)/\partial r" /> を用いれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Chapter 1 で直交座標で計算した回る流れを、円柱座標で計算し直します。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (回る流れの回転)">
                <p><InlineMath math="\mathbf{F} = r\hat{\mathbf{e}}_\theta = (-r\sin\theta, r\cos\theta, 0) = (-y, x, 0)" /> では <InlineMath math="F_r = F_z = 0" />、<InlineMath math="F_\theta = r" /> なので、Proposition 2.2-4 より</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = \frac{1}{r}\frac{\partial(r^2)}{\partial r}\hat{\mathbf{e}}_z = 2\hat{\mathbf{e}}_z" />
                <p className="mt-2">である。これは Example 1.3-1 (2) の結果 <InlineMath math="(0, 0, 2)" /> と一致する。</p>

            </ContentBox>

            <p>
                ラプラシアンは、勾配の発散として得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-5 (円柱座標のラプラシアン)">
                <p><InlineMath math="f" /> を <InlineMath math="C^2" /> 級スカラー場とすると、<InlineMath math="r > 0" /> で</p>
                <BlockMath math="\Delta f = \frac{1}{r}\frac{\partial}{\partial r}\left(r\frac{\partial f}{\partial r}\right) + \frac{1}{r^2}\frac{\partial^2 f}{\partial\theta^2} + \frac{\partial^2 f}{\partial z^2}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta f = \mathrm{div}(\nabla f)" /> である。Proposition 2.2-2 より <InlineMath math="\nabla f" /> の成分は <InlineMath math="F_r = \partial f/\partial r" />、<InlineMath math="F_\theta = (1/r)\,\partial f/\partial\theta" />、<InlineMath math="F_z = \partial f/\partial z" /> であり、<InlineMath math="f" /> が <InlineMath math="C^2" /> 級なのでこれらは <InlineMath math="C^1" /> 級である。Proposition 2.2-3 に代入すると</p>
                <BlockMath math="\Delta f = \frac{1}{r}\frac{\partial}{\partial r}\left(r\frac{\partial f}{\partial r}\right) + \frac{1}{r}\frac{\partial}{\partial\theta}\left(\frac{1}{r}\frac{\partial f}{\partial\theta}\right) + \frac{\partial}{\partial z}\left(\frac{\partial f}{\partial z}\right)" />
                <p className="mt-2">となり、第2項は <InlineMath math="(1/r^2)\,\partial^2 f/\partial\theta^2" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円柱座標のラプラシアンを使って、調和関数を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-6 (円柱座標での調和関数)">
                <p>(1) <InlineMath math="f = r^2\cos 2\theta" /> とする。<InlineMath math="r^2\cos 2\theta = r^2(\cos^2\theta - \sin^2\theta) = x^2 - y^2" /> である。</p>
                <BlockMath math="\begin{aligned} \frac{1}{r}\frac{\partial}{\partial r}(r \cdot 2r\cos 2\theta) &= 4\cos 2\theta, \\ \frac{1}{r^2}\frac{\partial^2}{\partial\theta^2}(r^2\cos 2\theta) &= -4\cos 2\theta \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="\Delta f = 0" /> であり、Example 1.4-6 (1) と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="f = \log r" /> とすると <InlineMath math="r\,\partial f/\partial r = 1" /> なので <InlineMath math="\Delta f = 0" />（<InlineMath math="r > 0" />）である。<InlineMath math="\log r" /> は <InlineMath math="z" /> 軸の外で調和関数である。</p>

            </ContentBox>

            <p>
                本節の公式を使うときに、ありがちな誤りがあります。
            </p>

            <ContentBox type="remark" title="単位基底ベクトルは動く">
                <p>直交座標では <InlineMath math="\mathrm{div}\,\mathbf{F} = \partial F_1/\partial x + \cdots" /> のように成分を微分して足すだけでした。しかし円柱座標で <InlineMath math="\partial F_r/\partial r + \partial F_\theta/\partial\theta + \partial F_z/\partial z" /> と計算すると誤りです。単位基底ベクトル <InlineMath math="\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta" /> は位置によって向きを変えるので、その変化の分（<InlineMath math="\mathrm{div}\,\hat{\mathbf{e}}_r = 1/r" /> など）が補正項として現れます。また <InlineMath math="\theta" /> 方向の微分には、長さに直すための <InlineMath math="1/r" /> がつきます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「円柱座標系」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「極座標系（球座標）」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円柱座標 <InlineMath math="(r, \theta, z)" /> のラメ係数は <InlineMath math="1, r, 1" /> であり、体積要素は <InlineMath math="r\,dr\,d\theta\,dz" /> である。</li>
                    <li>勾配は <InlineMath math="\nabla f = f_r\hat{\mathbf{e}}_r + (1/r)f_\theta\hat{\mathbf{e}}_\theta + f_z\hat{\mathbf{e}}_z" /> である。</li>
                    <li>発散・回転の公式は、基底ベクトルの発散 <InlineMath math="\mathrm{div}\,\hat{\mathbf{e}}_r = 1/r" /> と回転 <InlineMath math="\mathrm{rot}\,\hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_z/r" /> を積の微分公式と組み合わせて導かれる。</li>
                    <li>ラプラシアンは <InlineMath math="\Delta f = (1/r)(rf_r)_r + (1/r^2)f_{\theta\theta} + f_{zz}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
