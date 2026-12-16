import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function VectorLineIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.2 のスカラー場の線積分は、曲線の向きによりませんでした。本節で扱うベクトル場の線積分は、力が物体にする仕事のように、曲線に沿った向きを本質的に含む量です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と向き</h2>

            <p className="leading-relaxed">力が一定で移動がまっすぐならば、仕事は力と変位の内積です。場所によって力が変わり、経路が曲がっている場合には、経路を短い区間に分けて内積を足し合わせます。この極限がベクトル場の線積分です。進行方向に直交する成分は、仕事をしません。</p>

            <p>
                ベクトル場の線積分は、場と速度ベクトルの内積を積分したものです。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (ベクトル場の線積分)">
                <p><InlineMath math="C" /> を区分的に滑らかな曲線 <InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^3" />、<InlineMath math="\mathbf{F} = (P, Q, R)" /> を <InlineMath math="C" /> を含む集合上の連続なベクトル場とする。</p>
                <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt" />
                <p className="mt-2">を <InlineMath math="\mathbf{F}" /> の <InlineMath math="C" /> に沿った<b>ベクトル場の線積分（line integral of a vector field）</b>という。<InlineMath math="\mathbf{r}(t) = (x(t), y(t), z(t))" /> と書くとき、これを</p>
                <BlockMath math="\begin{aligned} &\int_C P\,dx + Q\,dy + R\,dz \\ &\quad = \int_a^b \left(P\,x'(t) + Q\,y'(t) + R\,z'(t)\right)dt \end{aligned}" />
                <p className="mt-2">とも書く。平面の場合も同様に定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (半円に沿った線積分)">
                <p><InlineMath math="\mathbf{F} = (y, -x, 0)" /> を、上半単位円 <InlineMath math="\mathbf{r}(t) = (\cos t, \sin t, 0)" />（<InlineMath math="0 \le t \le \pi" />）に沿って積分する。<InlineMath math="\mathbf{r}'(t) = (-\sin t, \cos t, 0)" /> なので</p>
                <BlockMath math="\mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = -\sin^2 t - \cos^2 t = -1" />
                <p className="mt-2">であり、<InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r} = -\pi" /> である。<InlineMath math="\mathbf{F}" /> は時計回りに回る場なので、反時計回りに進むと負の値になる。</p>

            </ContentBox>

            <p>
                正則な曲線では、ベクトル場の線積分を接線成分のスカラー線積分として書き直せます。そこから、向きに対する振る舞いがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (接線成分による表示と向き)">
                <p>(1) <InlineMath math="C" /> が正則曲線ならば、<InlineMath math="\mathbf{T}" /> を単位接ベクトルとして</p>
                <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = \int_C \mathbf{F} \cdot \mathbf{T}\,ds" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">(2) Proposition 3.1-1 と同じ <InlineMath math="\varphi" /> について、<InlineMath math="\tilde{\mathbf{r}} = \mathbf{r} \circ \varphi" /> に沿った線積分は、<InlineMath math="\varphi' > 0" /> ならば <InlineMath math="\mathbf{r}" /> に沿った線積分に等しく、<InlineMath math="\varphi' < 0" /> ならばその <InlineMath math="-1" /> 倍に等しい。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathbf{r}'(t) = |\mathbf{r}'(t)|\,\mathbf{T}(t)" /> なので、<InlineMath math="\mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = (\mathbf{F} \cdot \mathbf{T})(t)\,|\mathbf{r}'(t)|" /> であり、右辺は Definition 3.2-1 の形をしている。</p>
                <p className="mt-2">(2) 連鎖律より <InlineMath math="\tilde{\mathbf{r}}'(\tau) = \mathbf{r}'(\varphi(\tau))\varphi'(\tau)" /> であり、置換積分 <InlineMath math="t = \varphi(\tau)" /> より</p>
                <BlockMath math="\begin{aligned} &\int_c^d \mathbf{F}(\mathbf{r}(\varphi(\tau))) \cdot \mathbf{r}'(\varphi(\tau))\,\varphi'(\tau)\,d\tau \\ &\quad = \int_{\varphi(c)}^{\varphi(d)} \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\varphi' > 0" /> ならば <InlineMath math="\varphi(c) = a" />、<InlineMath math="\varphi(d) = b" /> なので右辺は元の線積分であり、<InlineMath math="\varphi' < 0" /> ならば <InlineMath math="\varphi(c) = b" />、<InlineMath math="\varphi(d) = a" /> なので右辺は元の線積分の <InlineMath math="-1" /> 倍である。スカラー場の場合と違い、<InlineMath math="\varphi'" /> に絶対値がつかないことが符号の違いを生む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題から、ベクトル場の線積分は「向きのついた曲線」に対して定まります。曲線 <InlineMath math="C" /> の向きを逆にしたものを <InlineMath math="-C" /> と書くと、<InlineMath math="\displaystyle \int_{-C} \mathbf{F} \cdot d\mathbf{r} = -\int_C \mathbf{F} \cdot d\mathbf{r}" /> です。一方で、同じ端点を結ぶ曲線でも、経路が違えば値は一般に異なります。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (経路による値の違い)">
                <p>平面の場 <InlineMath math="\mathbf{F} = (x^2, xy)" /> を、<InlineMath math="(0, 0)" /> から <InlineMath math="(1, 1)" /> まで2つの経路で積分する。</p>
                <p className="mt-2">(1) 線分 <InlineMath math="\mathbf{r}(t) = (t, t)" /> では <InlineMath math="\mathbf{F} \cdot \mathbf{r}' = t^2 + t^2 = 2t^2" /> なので、積分は <InlineMath math="2/3" /> である。</p>
                <p className="mt-2">(2) 放物線 <InlineMath math="\mathbf{r}(t) = (t, t^2)" /> では <InlineMath math="\mathbf{r}' = (1, 2t)" /> なので <InlineMath math="\mathbf{F} \cdot \mathbf{r}' = t^2 + t \cdot t^2 \cdot 2t = t^2 + 2t^4" /> であり、積分は <InlineMath math="1/3 + 2/5 = 11/15" /> である。</p>
                <p className="mt-2">両者は異なるので、この場の線積分は経路に依存する。</p>

            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>経路による線積分の違い。場 <InlineMath math="\mathbf{F}=(x^2,xy)" /> を、線分 <InlineMath math="(t,t)" /> に沿って積分すると <InlineMath math="2/3" />、放物線 <InlineMath math="(t,t^2)" /> に沿って積分すると <InlineMath math="11/15" /> になる。</>}>
                <Fig3_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">計算の手順は共通です。曲線をパラメータで表し、場に代入し、速度との内積をとって、1変数の積分にします。経路が折れ線の場合には、辺ごとに計算して足し合わせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">仕事・循環と評価</h2>

            <p>
                ベクトル場の線積分には、物理的な名前がついています。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (仕事と循環)">
                <p><InlineMath math="\mathbf{F}" /> を力の場とするとき、曲線 <InlineMath math="C" /> に沿った線積分 <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r}" /> を、物体が <InlineMath math="C" /> に沿って動く間に <InlineMath math="\mathbf{F}" /> がする<b>仕事（work）</b>という。<InlineMath math="C" /> が閉曲線のとき、線積分を</p>
                <BlockMath math="\oint_C \mathbf{F} \cdot d\mathbf{r}" />
                <p className="mt-2">と書き、<InlineMath math="\mathbf{F}" /> の <InlineMath math="C" /> に沿った<b>循環（circulation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (重力がする仕事)">
                <p>一様な重力場 <InlineMath math="\mathbf{F} = (0, 0, -mg)" /> のもとで、物体が線分 <InlineMath math="\mathbf{r}(t) = (t, t, ht)" />（<InlineMath math="0 \le t \le 1" />）に沿って <InlineMath math="(0, 0, 0)" /> から <InlineMath math="(1, 1, h)" /> まで動く。<InlineMath math="\mathbf{F} \cdot \mathbf{r}' = (0, 0, -mg) \cdot (1, 1, h) = -mgh" /> なので、仕事は <InlineMath math="-mgh" /> である。高さ <InlineMath math="h" /> だけ持ち上げると、重力は負の仕事をする。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (回る流れの循環)">
                <p><InlineMath math="\mathbf{F} = (-y, x, 0)" /> の、半径 <InlineMath math="R" /> の円 <InlineMath math="\mathbf{r}(t) = (R\cos t, R\sin t, 0)" />（<InlineMath math="0 \le t \le 2\pi" />）に沿った循環を求める。<InlineMath math="\mathbf{F} \cdot \mathbf{r}' = R^2\sin^2 t + R^2\cos^2 t = R^2" /> なので</p>
                <BlockMath math="\oint_C \mathbf{F} \cdot d\mathbf{r} = 2\pi R^2" />
                <p className="mt-2">である。円の面積 <InlineMath math="\pi R^2" /> で割ると <InlineMath math="2" /> であり、<InlineMath math="(\mathrm{rot}\,\mathbf{F})_3 = 2" />（Example 1.3-1）と一致する。</p>

            </ContentBox>

            <p>
                線積分の大きさは、場の大きさと曲線の長さで上から押さえられます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (線積分の評価)">
                <p><InlineMath math="C" /> を区分的に滑らかな曲線、<InlineMath math="L(C)" /> をその弧長、<InlineMath math="\mathbf{F}" /> を <InlineMath math="C" /> 上で連続なベクトル場とする。このとき <InlineMath math="\displaystyle \max_C |\mathbf{F}|" /> が存在し</p>
                <BlockMath math="\left|\int_C \mathbf{F} \cdot d\mathbf{r}\right| \le \left(\max_C |\mathbf{F}|\right) L(C)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> は閉区間の連続像なのでコンパクトであり、<InlineMath math="|\mathbf{F}|" /> は <InlineMath math="C" /> 上で最大値 <InlineMath math="M" /> をとる。積分の絶対値の評価とコーシー＝シュワルツの不等式より</p>
                <BlockMath math="\begin{aligned} &\left|\int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt\right| \\ &\quad \le \int_a^b |\mathbf{F}(\mathbf{r}(t))|\,|\mathbf{r}'(t)|\,dt \\ &\quad \le M\int_a^b |\mathbf{r}'(t)|\,dt = M\,L(C) \end{aligned}" />
                <p className="mt-2">である。区分的に滑らかな場合は各区間で同じ評価をして加えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この評価は、小さな曲線に沿った線積分が小さいことを保証します。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (小さな円に沿った循環)">
                <p><InlineMath math="\mathbf{F}" /> を点 <InlineMath math="\mathbf{p}" /> の近くで連続なベクトル場とし、<InlineMath math="|\mathbf{x} - \mathbf{p}| \le \delta" /> で <InlineMath math="|\mathbf{F}| \le M" /> とする。<InlineMath math="\mathbf{p}" /> を中心とする半径 <InlineMath math="\varepsilon < \delta" /> の円 <InlineMath math="C_\varepsilon" /> に沿った循環は、Proposition 3.3-2 より</p>
                <BlockMath math="\left|\oint_{C_\varepsilon} \mathbf{F} \cdot d\mathbf{r}\right| \le M \cdot 2\pi\varepsilon \to 0 \quad (\varepsilon \to 0)" />
                <p className="mt-2">をみたす。Example 3.3-4 で見たように、循環を面積 <InlineMath math="\pi\varepsilon^2" /> で割ったものは一般に <InlineMath math="0" /> に収束しないが、循環そのものは <InlineMath math="0" /> に収束する。</p>

            </ContentBox>

            <p>
                最後に、線積分の記号と物理的な意味を補足します。
            </p>

            <ContentBox type="remark" title="仕事とエネルギー">
                <p>質量 <InlineMath math="m" /> の質点が力 <InlineMath math="\mathbf{F}" /> を受けて運動方程式 <InlineMath math="m\mathbf{r}'' = \mathbf{F}(\mathbf{r})" /> に従って動くとき、<InlineMath math="\mathbf{F} \cdot \mathbf{r}' = m\mathbf{r}'' \cdot \mathbf{r}' = (d/dt)(m|\mathbf{r}'|^2/2)" /> です。両辺を積分すると、力がした仕事は運動エネルギーの変化に等しくなります。記号 <InlineMath math="d\mathbf{r}" /> は、曲線に沿った向きをもつ微小変位 <InlineMath math="\mathbf{r}'(t)\,dt" /> を表しています。</p>

            </ContentBox>

            <p className="leading-relaxed">値が経路によらない場では、線積分の計算はずっと簡単になります。どのような場がそうなるのかを、次節で調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル場の線積分は <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt" /> であり、接線成分の線積分 <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot \mathbf{T}\,ds" /> に等しい。</li>
                    <li>向きを保つ再パラメータ化では不変、向きを逆にすると符号が反転する。端点が同じでも経路によって値は一般に異なる。</li>
                    <li>力の場の線積分は仕事、閉曲線に沿った線積分は循環と呼ばれる。</li>
                    <li><InlineMath math="\displaystyle |\int_C \mathbf{F} \cdot d\mathbf{r}| \le (\max_C |\mathbf{F}|) L(C)" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
