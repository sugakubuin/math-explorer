import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ModuleDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ベクトル空間は体の元をスカラーとして掛けられる加法群でした。スカラーを一般の環の元に広げたものが加群です。加群の言葉を使うと、ベクトル空間、アーベル群、イデアル、さらには線形変換を備えたベクトル空間までを同じ枠組みで扱えます。この節では加群を定義し、その基本的な例を調べます。この章では、環は単位元をもつが可換とは限らないものとし、可換性が必要なときはそのつど明記します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加群の定義</h2>

            <p className="leading-relaxed">
                ベクトル空間の公理のうち、スカラーが体であることを使わない部分だけを取り出します。
            </p>

            <ContentBox type="definition" title="Definition 10.1-1 (左加群)">
                <p><InlineMath math="R" /> を環とする。加法についてのアーベル群 <InlineMath math="M" /> と写像 <InlineMath math="R \times M \to M" />、<InlineMath math="(r, m) \mapsto rm" />（<b>スカラー倍</b>）の組が、任意の <InlineMath math="r, s \in R" />、<InlineMath math="m, n \in M" /> について次を満たすとき、<InlineMath math="M" /> を<b>左 <InlineMath math="R" />-加群</b>（left <InlineMath math="R" />-module）という。</p>
                <p className="mt-2">(1) <InlineMath math="r(m + n) = rm + rn" /></p>
                <p className="mt-2">(2) <InlineMath math="(r + s)m = rm + sm" /></p>
                <p className="mt-2">(3) <InlineMath math="(rs)m = r(sm)" /></p>
                <p className="mt-2">(4) <InlineMath math="1m = m" /></p>
                <p className="mt-2">以下、単に <InlineMath math="R" />-加群といえば左 <InlineMath math="R" />-加群を指す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (加群の基本的な例)">
                <p>(1) 体 <InlineMath math="K" /> 上のベクトル空間は、<InlineMath math="K" />-加群にほかならない。</p>
                <p className="mt-2">(2) アーベル群 <InlineMath math="A" /> は、<InlineMath math="n > 0" /> について <InlineMath math="na = a + \cdots + a" />（<InlineMath math="n" /> 個）、<InlineMath math="0a = 0" />、<InlineMath math="(-n)a = -(na)" /> とおくことで <InlineMath math="\mathbb{Z}" />-加群になる。公理 (2)(4) から <InlineMath math="2a = (1 + 1)a = a + a" /> などが従うので、<InlineMath math="\mathbb{Z}" />-加群の構造はこれに限る。よってアーベル群と <InlineMath math="\mathbb{Z}" />-加群は同じものである。</p>
                <p className="mt-2">(3) 環 <InlineMath math="R" /> の左イデアル <InlineMath math="I" />（加法部分群で <InlineMath math="RI \subset I" /> を満たすもの）は、<InlineMath math="R" /> の積をスカラー倍として <InlineMath math="R" />-加群になる。特に <InlineMath math="R" /> 自身が <InlineMath math="R" />-加群である。可換環ではイデアルが <InlineMath math="R" />-加群になる。</p>
                <p className="mt-2">(4) <InlineMath math="R^n" /> は成分ごとの和と <InlineMath math="r(a_1, \ldots, a_n) = (ra_1, \ldots, ra_n)" /> で <InlineMath math="R" />-加群になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベクトル空間で成り立つ基本的な計算規則は、加群でも同じように成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-1 (加群の基本的な計算規則)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> の任意の元 <InlineMath math="m" /> と <InlineMath math="r \in R" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="0m = 0" />（左辺の <InlineMath math="0" /> は <InlineMath math="R" /> の零元、右辺は <InlineMath math="M" /> の零元）</p>
                <p className="mt-2">(2) <InlineMath math="r0 = 0" /></p>
                <p className="mt-2">(3) <InlineMath math="(-r)m = -(rm)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 公理 (2) より <InlineMath math="0m = (0 + 0)m = 0m + 0m" /> である。両辺に <InlineMath math="M" /> での <InlineMath math="0m" /> の逆元を加えると <InlineMath math="0 = 0m" /> を得る。</p>
                <p className="mt-2">(2) 公理 (1) より <InlineMath math="r0 = r(0 + 0) = r0 + r0" /> であり、同様に <InlineMath math="r0 = 0" /> を得る。</p>
                <p className="mt-2">(3) 公理 (2) と (1) より <InlineMath math="rm + (-r)m = (r + (-r))m = 0m = 0" /> なので、<InlineMath math="(-r)m" /> は <InlineMath math="rm" /> の加法の逆元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一方、ベクトル空間と違って、<InlineMath math="0" /> でないスカラーと <InlineMath math="0" /> でない元の積が <InlineMath math="0" /> になることがあります。
            </p>

            <ContentBox type="example" title={<span>Example 10.1-2 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> でのスカラー倍)</span>}>
                <p><InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> で計算すると</p>
                <BlockMath math="\begin{aligned} 4 \cdot \bar{2} &= \bar{8} = \bar{2} \\ 3 \cdot \bar{2} &= \bar{6} = \bar{0} \end{aligned}" />
                <p>である。<InlineMath math="3 \neq 0" />、<InlineMath math="\bar{2} \neq \bar{0}" /> なのに <InlineMath math="3 \cdot \bar{2} = \bar{0}" /> となる。また <InlineMath math="4 \cdot \bar{2} = 1 \cdot \bar{2}" /> だが <InlineMath math="4 \neq 1" /> である。ベクトル空間では <InlineMath math="am = 0" />（<InlineMath math="a \neq 0" />）から <InlineMath math="a^{-1}" /> を掛けて <InlineMath math="m = 0" /> を導けたが、加群ではスカラーに逆元がないため、この議論はできない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形変換と多項式環上の加群</h2>

            <p className="leading-relaxed">
                加群の考え方が特に威力を発揮するのは、線形変換の研究です。ベクトル空間 <InlineMath math="V" /> 上の線形変換 <InlineMath math="T" /> があると、多項式 <InlineMath math="f" /> を <InlineMath math="V" /> の元に「<InlineMath math="f(T)" /> を施す」という形で作用させられます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 10.1-2 (<InlineMath math="k[x]" />-加群と線形変換)</span>}>
                <p><InlineMath math="k" /> を体とする。</p>
                <p className="mt-2">(1) <InlineMath math="k" />-ベクトル空間 <InlineMath math="V" /> と線形変換 <InlineMath math="T : V \to V" /> に対し、<InlineMath math="\displaystyle f = \sum_i a_i x^i" /> について <InlineMath math="\displaystyle f \cdot v = f(T)(v) = \sum_i a_i T^i(v)" /> と定めると、<InlineMath math="V" /> は <InlineMath math="k[x]" />-加群になる。これは <InlineMath math="x \cdot v = T(v)" /> を満たし、定数 <InlineMath math="a \in k" /> の作用が元のスカラー倍に一致する唯一の <InlineMath math="k[x]" />-加群の構造である。</p>
                <p className="mt-2">(2) 逆に <InlineMath math="k[x]" />-加群 <InlineMath math="M" /> は、定数によるスカラー倍で <InlineMath math="k" />-ベクトル空間となり、<InlineMath math="T(v) = x \cdot v" /> は線形変換である。</p>
                <p className="mt-2">(1) と (2) の対応は互いに逆である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f \mapsto f(T)" /> は、多項式に <InlineMath math="T" /> を代入する写像 <InlineMath math="k[x] \to \mathrm{End}_k(V)" /> である。<InlineMath math="T" /> の冪どうしは可換で、<InlineMath math="k" /> のスカラー倍とも可換なので、多項式の積の係数が畳み込みで与えられることから <InlineMath math="(fg)(T) = f(T)g(T)" /> が成り立つ。和についても <InlineMath math="(f + g)(T) = f(T) + g(T)" /> であり、<InlineMath math="1(T) = \mathrm{id}" /> である。これらはそれぞれ公理 (3)(2)(4) を与え、公理 (1) は <InlineMath math="f(T)" /> が線形であることから従う。一意性については、公理 (2)(3) より <InlineMath math="\displaystyle (\sum_i a_i x^i) \cdot v = \sum_i a_i (x \cdot (x \cdot \cdots (x \cdot v)))" /> となるので、作用は <InlineMath math="x \cdot v = T(v)" /> と <InlineMath math="k" /> の作用で決まる。</p>
                <p className="mt-2">(2) 公理 (1)〜(4) を定数 <InlineMath math="a \in k" /> に制限すると、ベクトル空間の公理になる。<InlineMath math="T(av + w) = x \cdot (av + w) = (xa) \cdot v + x \cdot w = a T(v) + T(w)" /> なので <InlineMath math="T" /> は線形である（<InlineMath math="k[x]" /> が可換なので <InlineMath math="xa = ax" />）。</p>
                <p className="mt-2">(1) から (2) を作ると元の <InlineMath math="(V, T)" /> に戻り、(2) から (1) を作ると、一意性より元の加群の構造に戻る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="(V, T)" /> から定まる <InlineMath math="k[x]" />-加群を <InlineMath math="V_T" /> と書きます。具体的な線形変換で計算してみます。
            </p>

            <ContentBox type="example" title="Example 10.1-3 (回転から定まる加群)">
                <p><InlineMath math="V = \mathbb{R}^2" /> と、<InlineMath math="90^\circ" /> 回転の行列 <InlineMath math="A" /> が定める線形変換 <InlineMath math="T(v) = Av" /> を考える。</p>
                <BlockMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad A^2 = -E" />
                <p>である。<InlineMath math="e_1 = (1, 0)^{\mathsf{T}}" /> について <InlineMath math="x \cdot e_1 = Ae_1 = e_2" />、<InlineMath math="x^2 \cdot e_1 = A^2 e_1 = -e_1" /> である。任意の <InlineMath math="v" /> について</p>
                <BlockMath math="(x^2 + 1) \cdot v = A^2 v + v = -v + v = 0" />
                <p>となる。<InlineMath math="0" /> でない多項式 <InlineMath math="x^2 + 1" /> がすべての元を <InlineMath math="0" /> に写すので、<InlineMath math="V_T" /> はスカラー倍で <InlineMath math="0" /> になる元ばかりの加群である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-4 (剰余環は加群)">
                <p><InlineMath math="R" /> の左イデアル <InlineMath math="I" /> について、加法群の剰余群 <InlineMath math="R/I" /> に <InlineMath math="r(a + I) = ra + I" /> と定める。<InlineMath math="a + I = a' + I" /> なら <InlineMath math="a - a' \in I" /> で、<InlineMath math="ra - ra' = r(a - a') \in I" /> なので、この定義は代表元の取り方によらない。公理 (1)〜(4) は <InlineMath math="R" /> の環の公理から従い、<InlineMath math="R/I" /> は <InlineMath math="R" />-加群になる。たとえば <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の <InlineMath math="\mathbb{Z}" />-加群の構造は、Example 10.1-1 (2) のものと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの例が示すように、加群はさまざまな対象を一つの言葉で扱う枠組みです。
            </p>

            <ContentBox type="remark" title="加群による統一と右加群">
                <p>体上の加群はベクトル空間、<InlineMath math="\mathbb{Z}" /> 上の加群はアーベル群、<InlineMath math="k[x]" /> 上の加群は線形変換付きのベクトル空間です。第 11 章では、<InlineMath math="\mathbb{Z}" /> と <InlineMath math="k[x]" /> がともに PID であることを使って、有限生成アーベル群の分類とジョルダン標準形を一つの定理から導きます。なお、スカラーを右から掛ける <InlineMath math="mr" /> で公理 <InlineMath math="m(rs) = (mr)s" /> などを課したものを<b>右加群</b>といいます。<InlineMath math="R" /> が可換なら <InlineMath math="mr = rm" /> と定めて左右を区別する必要はありませんが、非可換環では区別が必要で、第 12 章ではこの区別が現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>環 <InlineMath math="R" /> の元によるスカラー倍をもつアーベル群を <InlineMath math="R" />-加群という。</li>
                    <li>ベクトル空間、アーベル群（<InlineMath math="\mathbb{Z}" />-加群）、左イデアル、<InlineMath math="R^n" />、<InlineMath math="R/I" /> は加群である。</li>
                    <li><InlineMath math="0m = 0" />、<InlineMath math="r0 = 0" />、<InlineMath math="(-r)m = -(rm)" /> が成り立つが、<InlineMath math="rm = 0" /> から <InlineMath math="r = 0" /> または <InlineMath math="m = 0" /> とは結論できない。</li>
                    <li><InlineMath math="k[x]" />-加群は、<InlineMath math="k" />-ベクトル空間と線形変換の組と同じものである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
