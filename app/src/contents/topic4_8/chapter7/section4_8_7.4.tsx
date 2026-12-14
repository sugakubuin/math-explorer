import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_3, Fig7_4_4 } from '../figures/Figures';

export default function StrangeAttractors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">馬蹄は、軌道がとどまる不変集合ですが、近くの軌道を引きつけるわけではありません。本節では、まず、近くの軌道を引きつける不変集合（アトラクター）を定義し、カオス的な力学をもつアトラクターを、ストレンジアトラクターとよんで、代表例であるエノン写像とローレンツ方程式を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アトラクター</h2>

            <ContentBox type="definition" title="Definition 7.4-1 (吸収領域とアトラクター)">
                <p>連続写像 <InlineMath math="F:\mathbb{R}^d\to\mathbb{R}^d" />（または流れ）について、有界な開集合 <InlineMath math="U" /> が <InlineMath math="F(\overline U)\subset U" /> を満たすとき、<InlineMath math="U" /> を<b>吸収領域（trapping region）</b>という。このとき、次の集合を <InlineMath math="U" /> に対する<b>アトラクター（attractor）</b>という。</p>
                <BlockMath math="A = \bigcap_{n\ge0}F^n(\overline U)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (吸収領域とアトラクター)">
                <p><InlineMath math="F(x) = x/2" />（<InlineMath math="\mathbb{R}" /> 上）では、<InlineMath math="U = (-1,1)" /> が吸収領域で、<InlineMath math="F^n(\overline U) = [-2^{-n},2^{-n}]" /> より <InlineMath math="A = \{0\}" /> である。回転 <InlineMath math="(r,\theta)\mapsto(r^{1/2},\theta+\alpha)" /> では、<InlineMath math="U = \{1/2<r<2\}" /> が吸収領域で、<InlineMath math="A" /> は単位円である。</p>
            </ContentBox>
            <p className="leading-relaxed">アトラクターの基本的な性質は、次のとおりです。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (アトラクターの性質)">
                <p><InlineMath math="A" /> を、吸収領域 <InlineMath math="U" /> に対するアトラクターとする。</p>
                <p>(1) <InlineMath math="A" /> は空でないコンパクト集合で、<InlineMath math="F(A) = A" /> を満たす。</p>
                <p>(2) 任意の <InlineMath math="x\in U" /> に対し、<InlineMath math="\omega(x)\subset A" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K_n = F^n(\overline U)" /> は、コンパクト集合の連続像で、コンパクトである。<InlineMath math="F(\overline U)\subset U\subset\overline U" /> から <InlineMath math="K_{n+1}\subset K_n" /> で、減少列である。コンパクト集合の空でない減少列の共通部分は空でないので、<InlineMath math="A\ne\emptyset" /> で、コンパクトである。<InlineMath math="F(A)\subset A" /> は、<InlineMath math="F(K_n) = K_{n+1}" /> から従う。逆に、<InlineMath math="y\in A" /> とすると、各 <InlineMath math="n" /> で <InlineMath math="y\in K_{n+1} = F(K_n)" /> なので、<InlineMath math="F^{-1}(y)\cap K_n" /> は空でないコンパクト集合で、<InlineMath math="n" /> について減少する。その共通部分は空でなく、その点 <InlineMath math="x\in A" /> が <InlineMath math="F(x) = y" /> を満たす。</p>
                <p>(2) <InlineMath math="x\in U" /> なら、<InlineMath math="F^n(x)\in K_n" /> で、<InlineMath math="n\ge m" /> で <InlineMath math="F^n(x)\in K_m" /> である。閉集合 <InlineMath math="K_m" /> は、<InlineMath math="\omega(x)" /> の点列の極限を含むので、<InlineMath math="\omega(x)\subset K_m" />（任意の <InlineMath math="m" />）で、<InlineMath math="\omega(x)\subset A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アトラクターが、複雑な力学をもつ場合を、次のように呼びます。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (ストレンジアトラクター)">
                <p>アトラクター <InlineMath math="A" /> が、カオス的な力学（<InlineMath math="F|_A" /> が初期値鋭敏依存性をもつ、または最大のリャプノフ指数が正）をもつとき、<InlineMath math="A" /> を<b>ストレンジアトラクター（strange attractor）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (ストレンジでないアトラクター)">
                <p><InlineMath math="F(x) = x/2" /> のアトラクター <InlineMath math="A = \{0\}" /> は、1点で、軌道は <InlineMath math="0" /> に収束するだけなので、鋭敏性も正のリャプノフ指数もなく、ストレンジアトラクターではない。一方、Example 7.4-1 の単位円上の回転 <InlineMath math="(r,\theta)\mapsto(r^{1/2},\theta+\alpha)" /> も、円上の力学は回転で、リャプノフ指数が <InlineMath math="0" /> なので、ストレンジではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エノン写像</h2>
            <p className="leading-relaxed">ストレンジアトラクターを与える、最も簡単な平面写像の例は、エノン写像です。</p>

            <ContentBox type="definition" title="Definition 7.4-3 (エノン写像)">
                <p>パラメータ <InlineMath math="a,b" /> に対し、次の写像を<b>エノン写像（Hénon map）</b>という。</p>
                <BlockMath math="H_{a,b}(x,y) = (1-ax^2+y,\ bx)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (エノン写像の不動点)">
                <p>不動点は、<InlineMath math="y = bx" /> と <InlineMath math="x = 1-ax^2+bx" /> から、<InlineMath math="ax^2+(1-b)x-1 = 0" /> を解いて、次で与えられる。</p>
                <BlockMath math="x_\pm = \frac{-(1-b)\pm\sqrt{(1-b)^2+4a}}{2a}" />
                <p>判別式 <InlineMath math="(1-b)^2+4a>0" /> のとき、不動点は2つ存在する。標準的な <InlineMath math="a = 1.4,\ b = 0.3" /> では、判別式は <InlineMath math="0.49+5.6 = 6.09>0" /> で、<InlineMath math="x_+\approx0.631" />、<InlineMath math="x_-\approx-1.131" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>エノン写像の軌道と不動点。</>}>
                <Fig7_4_3 />
            </Figure>

            <p className="leading-relaxed">エノン写像は、次の性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (エノン写像の性質)">
                <p>(1) <InlineMath math="b\ne0" /> のとき、<InlineMath math="H_{a,b}" /> は、<InlineMath math="\mathbb{R}^2" /> の微分同相写像で、<InlineMath math="\det DH = -b" /> である。</p>
                <p>(2) <InlineMath math="|b|<1" /> ならば、面積を一様な比 <InlineMath math="|b|" /> で縮める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 逆写像は、<InlineMath math="(u,v)\mapsto(v/b,\ u-1+a(v/b)^2)" /> で与えられ、<InlineMath math="C^\infty" /> 級である。<InlineMath math="DH = \begin{pmatrix}-2ax&1\\b&0\end{pmatrix}" /> の行列式は <InlineMath math="-b" /> である。</p>
                <p>(2) 変数変換の公式により、面積は <InlineMath math="|\det DH| = |b|" /> 倍される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="a = 1.4,\ b = 0.3" /> では、数値計算により、フラクタル状の構造をもつアトラクターが観察されます。その構造は、1次元の方向（不安定多様体）に折りたたまれて伸びた曲線の、断面がカントール集合状となる形です。ただし、このアトラクターの厳密な存在や、カオス性の証明は、難しい問題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ローレンツ方程式</h2>

            <ContentBox type="definition" title="Definition 7.4-4 (ローレンツ方程式)">
                <p>パラメータ <InlineMath math="\sigma,r,b>0" /> に対し、次の <InlineMath math="\mathbb{R}^3" /> 上の常微分方程式を<b>ローレンツ方程式（Lorenz equations）</b>という。</p>
                <BlockMath math="\dot x = \sigma(y-x)" />
                <BlockMath math="\dot y = rx-y-xz" />
                <BlockMath math="\dot z = xy-bz" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-4 (ローレンツ方程式の平衡点)">
                <p>原点は常に平衡点である。<InlineMath math="r>1" /> では、さらに2つの平衡点 <InlineMath math="C_\pm = (\pm\sqrt{b(r-1)},\ \pm\sqrt{b(r-1)},\ r-1)" /> が存在する。実際、<InlineMath math="\dot x = 0" /> から <InlineMath math="y = x" />、<InlineMath math="\dot z = 0" /> から <InlineMath math="z = x^2/b" />、<InlineMath math="\dot y = 0" /> から <InlineMath math="rx-x-x\cdot x^2/b = 0" />、すなわち <InlineMath math="x^2 = b(r-1)" /> が従う。原点での線形化の行列は、<InlineMath math="\begin{pmatrix}-\sigma&\sigma\\r&-1\end{pmatrix}" /> と <InlineMath math="-b" /> のブロックで、<InlineMath math="r>1" /> のとき、固有値の積 <InlineMath math="\sigma-\sigma r<0" /> から、鞍点である。</p>
            </ContentBox>

            <Figure label="Figure 7.4-2" caption={<>ローレンツ方程式の軌道と平衡点。</>}>
                <Fig7_4_4 />
            </Figure>

            <p className="leading-relaxed">ローレンツ方程式は、3次元の流れに、一様な体積の縮小と、有界な吸収領域があることが、次の命題から分かります。</p>

            <ContentBox type="proposition" title="Proposition 7.4-3 (体積の縮小と吸収領域)">
                <p>(1) ローレンツ方程式のベクトル場の発散は、<InlineMath math="-(\sigma+1+b)<0" /> で一定である。したがって、流れは、体積を、時間 <InlineMath math="t" /> で <InlineMath math="e^{-(\sigma+1+b)t}" /> 倍に縮める。</p>
                <p>(2) <InlineMath math="E(x,y,z) = x^2+y^2+(z-\sigma-r)^2" /> について、ある <InlineMath math="R" /> が存在して、<InlineMath math="E>R" /> のとき <InlineMath math="\dot E<0" /> である。したがって、球 <InlineMath math="\{E<R'\}" />（<InlineMath math="R'>R" />）は、前向きに不変な吸収領域となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 発散を計算すると、<InlineMath math="-\sigma-1-b" /> である。体積の縮小は、リウヴィルの公式による。</p>
                <p>(2) <InlineMath math="w = z-\sigma-r" /> とおくと、<InlineMath math="\tfrac12\dot E = -\sigma x^2-y^2-bwz" /> で、<InlineMath math="z = w+\sigma+r" /> を代入して平方完成すると、<InlineMath math="m = (\sigma+r)/2" /> について、次を得る。</p>
                <BlockMath math="\dot E = -2\sigma x^2-2y^2-2b(z-m)^2+2bm^2" />
                <p><InlineMath math="c = \min(\sigma,1,b)" /> と <InlineMath math="Q = x^2+y^2+(z-m)^2" /> について、<InlineMath math="\dot E\le-2cQ+2bm^2" /> である。また、<InlineMath math="(z-2m)^2\le2(z-m)^2+2m^2" /> から <InlineMath math="E\le2Q+2m^2" /> で、<InlineMath math="Q\ge(E-2m^2)/2" /> である。したがって、<InlineMath math="\dot E\le-c(E-2m^2)+2bm^2" /> となり、<InlineMath math="E>2m^2+2bm^2/c" /> のとき <InlineMath math="\dot E<0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">体積が縮むので、吸収領域に対するアトラクターは、体積がゼロ（測度ゼロ）になります。パラメータ <InlineMath math="\sigma = 10,\ b = 8/3,\ r = 28" /> での数値計算では、アトラクターは、2つの翼をもつ蝶の形で、軌道は、2つの平衡点 <InlineMath math="C_\pm" /> のまわりを、不規則に行き来します。</p>

            <ContentBox type="remark" title="ローレンツ・アトラクターの厳密な扱い">
                <p>ローレンツ・アトラクターがカオス的であることは、数値計算では明らかですが、厳密な証明は難しく、最終的にはタッカーによって、計算機による厳密な計算を用いて示されました。そこでは、断面上のポアンカレ写像が、1次元の拡大写像に帰着されることが、重要な役割を果たします。ローレンツ・アトラクターは、<InlineMath math="C^1" /> 級の摂動で壊れる可能性があり、構造安定でない点で、前節の馬蹄とは、異なる性質をもつアトラクターです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>吸収領域に対して、アトラクターは空でないコンパクト不変集合で、領域内の軌道の極限集合を含む（Definition 7.4-1、Proposition 7.4-1）。</li>
                    <li>カオス的な力学をもつアトラクターを、ストレンジアトラクターという（Definition 7.4-2）。</li>
                    <li>エノン写像は一様な面積縮小を、ローレンツ方程式は一様な体積縮小と吸収領域をもつ（Proposition 7.4-2、Proposition 7.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
