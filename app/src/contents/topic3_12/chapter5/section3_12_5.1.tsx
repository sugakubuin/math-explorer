import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function CrossRatioAndHarmonicConjugates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                射影変換は、長さも、長さの比も、平行性も保ちません。それでも直線上の 4 点については、ある量が射影変換で変わらずに残ります。それが複比です。複比は、メネラウスやチェバの定理に現れた比の積を、射影幾何の言葉で統一するもので、Chapter 6 の双曲距離にも再び現れます。この節では複比を定義して射影不変性を示し、複比が <InlineMath math="-1" /> になる調和共役と、それを与える完全四角形を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複比</h2>

            <p className="leading-relaxed">
                射影直線 <InlineMath math="\mathbb{P}^1(K)" /> の点を <InlineMath math="[x : y]" /> と書き、<InlineMath math="t = x/y" /> で <InlineMath math="K \cup \{\infty\}" /> と同一視します（Example 4.2-1）。2 つのベクトル <InlineMath math="u = (u_1, u_2)" />、<InlineMath math="v = (v_1, v_2)" /> に対し、<InlineMath math="[u\,v] = u_1v_2 - u_2v_1" /> と書くと、有限点 <InlineMath math="a = [a : 1]" />、<InlineMath math="c = [c : 1]" /> では <InlineMath math="[c\,a] = c - a" /> です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (複比)">
                <p><InlineMath math="\mathbb{P}^1(K)" /> の相異なる 4 点 <InlineMath math="a, b, c, d" /> に対し、</p>
                <BlockMath math="(a, b; c, d) = \frac{[c\,a]\,[d\,b]}{[c\,b]\,[d\,a]}" />
                <p>を<b>複比（cross ratio）</b>という。有限点では <InlineMath math="(a, b; c, d) = \dfrac{(c - a)(d - b)}{(c - b)(d - a)}" /> であり、<InlineMath math="\infty" /> を含むときは、<InlineMath math="\infty" /> を含む因子を（分子と分母で 1 つずつ）約分して扱う。たとえば <InlineMath math="(\infty, b; c, d) = \dfrac{d - b}{c - b}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (複比の計算)">
                <p><InlineMath math="(1, 2; 3, 4) = \dfrac{(3 - 1)(4 - 2)}{(3 - 2)(4 - 1)} = \dfrac{4}{3}" /> である。<InlineMath math="\infty" /> を含む場合、<InlineMath math="(\infty, 1; 1/2, 1/3) = \dfrac{1/3 - 1}{1/2 - 1} = \dfrac{-2/3}{-1/2} = \dfrac{4}{3}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                複比の重要性は、次の不変性にあります。射影変換を何度施しても、4 点の複比は変わりません。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (複比の射影不変性)">
                <p>射影変換 <InlineMath math="f : \mathbb{P}^1 \to \mathbb{P}^1" /> に対し、次が成り立つ。</p>
                <BlockMath math="(f(a), f(b); f(c), f(d)) = (a, b; c, d)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を行列 <InlineMath math="A \in GL_2(K)" /> が誘導するとし、点の代表ベクトルを <InlineMath math="a, b, c, d" /> とする。2 次の行列式の性質により <InlineMath math="[Au\,Av] = \det A \cdot [u\,v]" /> である。複比の分子 <InlineMath math="[c\,a][d\,b]" /> と分母 <InlineMath math="[c\,b][d\,a]" /> は、どちらも <InlineMath math="[\cdot\,\cdot]" /> の 2 個の積であるから、代表ベクトルを <InlineMath math="Aa, Ab, Ac, Ad" /> に取り替えると、分子と分母が同じ <InlineMath math="(\det A)^2" /> 倍される。また各点の代表ベクトルを定数倍しても、各点が分子と分母に 1 回ずつ現れるので、値は変わらない（well-defined）。したがって複比は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                4 点の順序を入れ替えると、複比の値は変わります。その変わり方は、次のように完全に記述できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (点の並べ替え)">
                <p><InlineMath math="\lambda = (a, b; c, d)" /> とする。</p>
                <p>(1) 隣り合う 2 点 <InlineMath math="a, b" /> または <InlineMath math="c, d" /> を入れ替えると、複比は逆数になる：<InlineMath math="(b, a; c, d) = (a, b; d, c) = 1/\lambda" />。</p>
                <p>(2) 中央の 2 点 <InlineMath math="b, c" /> を入れ替えると、複比は <InlineMath math="1 - \lambda" /> になる：<InlineMath math="(a, c; b, d) = 1 - \lambda" />。</p>
                <p>したがって、4 点を並べ替えて得られる複比は、次の 6 個の値のいずれかである。</p>
                <BlockMath math="\lambda, \quad \frac{1}{\lambda}, \quad 1 - \lambda, \quad \frac{1}{1 - \lambda}, \quad \frac{\lambda - 1}{\lambda}, \quad \frac{\lambda}{\lambda - 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義より <InlineMath math="(b, a; c, d) = \dfrac{(c - b)(d - a)}{(c - a)(d - b)} = \dfrac{1}{\lambda}" />、同様に <InlineMath math="(a, b; d, c) = \dfrac{(d - a)(c - b)}{(d - b)(c - a)} = \dfrac{1}{\lambda}" />。</p>
                <p>(2) 恒等式 <InlineMath math="(c - b)(d - a) - (c - a)(d - b) = (a - b)(d - c)" /> を、辺々 <InlineMath math="(c - b)(d - a)" /> で割ると</p>
                <BlockMath math="\begin{aligned} 1 - \lambda &= \frac{(a - b)(d - c)}{(c - b)(d - a)} \\ &= \frac{(b - a)(d - c)}{(b - c)(d - a)} \\ &= (a, c; b, d) \end{aligned}" />
                <p>を得る。隣り合う 2 点の入れ替え 3 つ（位置 1-2、2-3、3-4）で、4 つの位置の任意の並べ替えが得られるので、複比の値は、<InlineMath math="\lambda \mapsto 1/\lambda" /> と <InlineMath math="\lambda \mapsto 1 - \lambda" /> の合成で得られる。この 2 つの写像が生成する群は、上の 6 個の関数からなる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (並べ替えの計算)">
                <p><InlineMath math="\lambda = (0, 1; 2, 3) = \dfrac{2 \cdot 2}{1 \cdot 3} = \dfrac{4}{3}" /> のとき、<InlineMath math="(1, 0; 2, 3) = 3/4" />、<InlineMath math="(0, 2; 1, 3) = 1 - 4/3 = -1/3" /> である。直接計算すると <InlineMath math="(0, 2; 1, 3) = \dfrac{(1 - 0)(3 - 2)}{(1 - 2)(3 - 0)} = -\dfrac{1}{3}" /> で、確かに一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影平面の中の直線上の点にも、同じ定義で複比を定めることができます。さらに、1 点を通る 4 直線（直線束）の複比も、その 4 直線を別の直線で切った 4 点の複比として定められます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (直線上の 4 点と直線束の複比)">
                <p>射影平面の直線 <InlineMath math="\ell" /> に対し、<InlineMath math="\ell" /> に対応する 2 次元部分空間の基底を選ぶと <InlineMath math="\ell \cong \mathbb{P}^1" /> となり、<InlineMath math="\ell" /> 上の 4 点の複比が定まる（基底の取り方による違いは射影変換であり、Theorem 5.1-1 により複比は変わらない）。点 <InlineMath math="S" /> を通る相異なる 4 直線の複比は、<InlineMath math="S" /> を通らない直線がそれらと交わる 4 点の複比とする。</p>
                <p>点 <InlineMath math="S" /> を通らない 2 直線 <InlineMath math="\ell, m" /> に対し、<InlineMath math="\ell" /> の点 <InlineMath math="x" /> を、直線 <InlineMath math="Sx" /> と <InlineMath math="m" /> の交点に移す写像 <InlineMath math="\ell \to m" /> を、<InlineMath math="S" /> を中心とする<b>配景（はいけい、perspectivity）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (直線束の複比)">
                <p>原点 <InlineMath math="S = (0, 0)" /> を通る 4 直線 <InlineMath math="y = 0" />、<InlineMath math="y = x" />、<InlineMath math="y = 2x" />、<InlineMath math="x = 0" /> を、直線 <InlineMath math="x = 1" /> で切ると、交点は <InlineMath math="y = 0, 1, 2" /> と、<InlineMath math="x = 0" /> と平行なので無限遠点 <InlineMath math="\infty" /> である。<InlineMath math="d = \infty" /> のとき複比は <InlineMath math="\dfrac{c - a}{c - b}" /> になるので、</p>
                <BlockMath math="(0, 1; 2, \infty) = \frac{2 - 0}{2 - 1} = 2" />
                <p>である。直線 <InlineMath math="y = 1" /> で切ると、交点の <InlineMath math="x" /> 座標は、順に <InlineMath math="\infty, 1, 1/2, 0" /> で、<InlineMath math="a = \infty" /> のとき複比は <InlineMath math="\dfrac{d - b}{c - b}" /> になるので、</p>
                <BlockMath math="(\infty, 1; 1/2, 0) = \frac{0 - 1}{1/2 - 1} = 2" />
                <p>で、切る直線によらず同じ値になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                直線束の複比が、切る直線によらないことが、次の命題から従います。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (配景は複比を保つ)">
                <p>配景 <InlineMath math="\ell \to m" /> は射影変換（<InlineMath math="\ell \cong \mathbb{P}^1" />、<InlineMath math="m \cong \mathbb{P}^1" /> の座標づけのもとで）であり、4 点の複比を保つ。したがって、直線束の複比は、切る直線のとり方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S, \ell, m" /> に対応する <InlineMath math="\mathbb{R}^3" /> のベクトル <InlineMath math="s" />、部分空間 <InlineMath math="W_\ell" />、<InlineMath math="W_m = \ker n" />（<InlineMath math="n" /> は線形形式）をとる。<InlineMath math="S \notin m" /> より <InlineMath math="n(s) \neq 0" />。<InlineMath math="x \in W_\ell" /> に対し</p>
                <BlockMath math="y = n(s)\,x - n(x)\,s" />
                <p>は、<InlineMath math="s, x" /> の張る平面（直線 <InlineMath math="Sx" /> に対応）に属し、<InlineMath math="n(y) = n(s)n(x) - n(x)n(s) = 0" /> より <InlineMath math="y \in W_m" />。<InlineMath math="S \notin \ell" /> より <InlineMath math="s, x" /> は一次独立（<InlineMath math="x \neq 0" /> のとき）で、<InlineMath math="y \neq 0" />。したがって <InlineMath math="x \mapsto y" /> は <InlineMath math="W_\ell" /> から <InlineMath math="W_m" /> への、単射な線形写像であり、2 次元どうしなので同型である。これは <InlineMath math="\ell \to m" /> の配景が射影変換であることを示し、Theorem 5.1-1 と同様に複比を保つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-4 (配景による複比の保存)">
                <p>直線 <InlineMath math="y = 1" /> 上の 4 点 <InlineMath math="(0, 1)" />、<InlineMath math="(1, 1)" />、<InlineMath math="(2, 1)" />、<InlineMath math="(3, 1)" /> を、原点から直線 <InlineMath math="x = 1" /> へ射影する。点 <InlineMath math="(t, 1)" /> を通る直線は <InlineMath math="x = 1" /> と <InlineMath math="(1, 1/t)" /> で交わり、<InlineMath math="t = 0" /> では平行なので無限遠点である。したがって像の <InlineMath math="y" /> 座標は <InlineMath math="\infty, 1, 1/2, 1/3" /> である。元の複比 <InlineMath math="(0, 1; 2, 3) = 4/3" />、像の複比 <InlineMath math="(\infty, 1; 1/2, 1/3) = 4/3" /> で、一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和共役と完全四角形</h2>

            <p className="leading-relaxed">
                複比が <InlineMath math="-1" /> という特別な値をとる場合を、調和共役といいます。この関係は、線分の内分点と外分点が同じ比をもつ関係（アポロニウスの円）の射影版です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-3 (調和共役)">
                <p>相異なる 4 点 <InlineMath math="a, b, c, d" /> に対し</p>
                <BlockMath math="(a, b; c, d) = -1" />
                <p>が成り立つとき、<InlineMath math="c" /> と <InlineMath math="d" /> は <InlineMath math="a, b" /> に関して互いに<b>調和共役（harmonic conjugate）</b>であるといい、4 点を<b>調和点列（harmonic range）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-5 (調和点列の例)">
                <p><InlineMath math="(0, 3; 1, -3) = \dfrac{(1 - 0)(-3 - 3)}{(1 - 3)(-3 - 0)} = \dfrac{-6}{6} = -1" /> であるから、<InlineMath math="1" /> と <InlineMath math="-3" /> は <InlineMath math="0, 3" /> に関して調和共役である。また、<InlineMath math="m = (a + b)/2" /> を線分 <InlineMath math="ab" /> の中点とすると、</p>
                <BlockMath math="(a, b; m, \infty) = \frac{m - a}{m - b} = \frac{(b - a)/2}{(a - b)/2} = -1" />
                <p>で、中点と無限遠点は調和共役である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                調和共役点は、定規だけで作図できます。その仕組みを与えるのが、完全四角形です。一般の位置の 4 点と、それらを結ぶ 6 本の直線のつくる図形です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-4 (完全四角形)">
                <p>一般の位置にある（どの 3 点も共線でない）4 点 <InlineMath math="A, B, C, D" /> を<b>頂点</b>、それらを結ぶ 6 本の直線を<b>辺</b>とする図形を<b>完全四角形（complete quadrangle）</b>という。対辺の交点</p>
                <BlockMath math="P = AB \cap CD, \quad Q = AC \cap BD, \quad R = AD \cap BC" />
                <p>を<b>対角点（diagonal points）</b>という。双対的に、4 本の直線（どの 3 本も共点でない）とそれらの 6 つの交点からなる図形を<b>完全四辺形（complete quadrilateral）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-6 (完全四角形の例)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (2, 0)" />、<InlineMath math="C = (0, 2)" />、<InlineMath math="D = (2, 2)" /> では、<InlineMath math="AB" />（<InlineMath math="y = 0" />）と <InlineMath math="CD" />（<InlineMath math="y = 2" />）は平行なので <InlineMath math="P" /> は <InlineMath math="x" /> 軸方向の無限遠点、<InlineMath math="AC" />（<InlineMath math="x = 0" />）と <InlineMath math="BD" />（<InlineMath math="x = 2" />）も平行なので <InlineMath math="Q" /> は <InlineMath math="y" /> 軸方向の無限遠点、<InlineMath math="AD" />（<InlineMath math="y = x" />）と <InlineMath math="BC" />（<InlineMath math="x + y = 2" />）は <InlineMath math="R = (1, 1)" /> で交わる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この図形から、調和共役の構成が得られます。対角点 <InlineMath math="Q, R" /> を結ぶ直線が、辺 <InlineMath math="AB" /> と交わる点 <InlineMath math="S" /> が、対角点 <InlineMath math="P" /> の調和共役になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (完全四角形の調和性)">
                <p>標数が <InlineMath math="2" /> でない体上で、完全四角形 <InlineMath math="ABCD" /> の対角点 <InlineMath math="Q, R" /> を結ぶ直線が直線 <InlineMath math="AB" /> と交わる点を <InlineMath math="S" /> とすると、次が成り立つ。</p>
                <BlockMath math="(A, B; P, S) = -1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-1 により、射影変換で <InlineMath math="A = [1 : 0 : 0]" />、<InlineMath math="B = [0 : 1 : 0]" />、<InlineMath math="C = [0 : 0 : 1]" />、<InlineMath math="D = [1 : 1 : 1]" /> としてよい。射影変換は直線を直線に移し、直線上の複比を保つ（Theorem 5.1-1）。このとき、</p>
                <BlockMath math="\begin{aligned} AB : z = 0, \quad CD : x = y, \quad AC : y = 0, \\ BD : x = z, \quad AD : y = z, \quad BC : x = 0 \end{aligned}" />
                <p>であるから、<InlineMath math="P = [1 : 1 : 0]" />、<InlineMath math="Q = [1 : 0 : 1]" />、<InlineMath math="R = [0 : 1 : 1]" />。直線 <InlineMath math="QR" /> は <InlineMath math="-x - y + z = 0" />（Example 4.2-3）で、<InlineMath math="AB : z = 0" /> との交点は <InlineMath math="x + y = 0" /> より <InlineMath math="S = [1 : -1 : 0]" /> である（標数が <InlineMath math="2" /> でないので <InlineMath math="S \neq P" />）。直線 <InlineMath math="AB" /> 上の点 <InlineMath math="[x : y : 0]" /> を <InlineMath math="x/y" /> で座標づけると、<InlineMath math="A = \infty" />、<InlineMath math="B = 0" />、<InlineMath math="P = 1" />、<InlineMath math="S = -1" /> で、</p>
                <BlockMath math="(A, B; P, S) = (\infty, 0; 1, -1) = \frac{-1 - 0}{1 - 0} = -1" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-7 (平行四辺形での調和性)">
                <p>Example 5.1-6 の完全四角形で、直線 <InlineMath math="QR" /> は <InlineMath math="R = (1, 1)" /> を通り <InlineMath math="y" /> 軸方向の直線 <InlineMath math="x = 1" /> で、直線 <InlineMath math="AB" />（<InlineMath math="y = 0" />）との交点は <InlineMath math="S = (1, 0)" />、すなわち <InlineMath math="AB" /> の中点である。<InlineMath math="P" /> は無限遠点であるから、<InlineMath math="(A, B; P, S) = (0, 2; \infty, 1) = \dfrac{1 - 2}{1 - 0} = -1" /> で、Example 5.1-5 の「中点と無限遠点は調和共役」と一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>平行四辺形の完全四角形と調和点列。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                調和共役点の作図の意味と、標数 2 での例外を補足します。
            </p>

            <ContentBox type="remark" title="定規だけの作図と標数 2 の例外">
                <p>Theorem 5.1-2 は、直線 <InlineMath math="AB" /> 上の点 <InlineMath math="P" /> の調和共役 <InlineMath math="S" /> を、定規だけで作図する方法を与えます。<InlineMath math="P" /> を通る <InlineMath math="AB" /> 以外の直線上に任意の 2 点 <InlineMath math="C, D" /> をとり、<InlineMath math="Q = AC \cap BD" />、<InlineMath math="R = AD \cap BC" /> を作って、直線 <InlineMath math="QR" /> と <InlineMath math="AB" /> の交点を <InlineMath math="S" /> とすればよい、という構成です（<InlineMath math="C, D" /> の選び方によらず同じ <InlineMath math="S" /> が得られます）。標数が <InlineMath math="2" /> の体では <InlineMath math="-1 = 1" /> となり、<InlineMath math="P = S" /> となるので、完全四角形の 3 つの対角点が共線になります。これがファノ平面の特徴で、ファノの公理とも呼ばれます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複比 <InlineMath math="(a, b; c, d)" /> は射影変換で不変である（Theorem 5.1-1）。</li>
                    <li>点の並べ替えで複比は <InlineMath math="\lambda, 1/\lambda, 1 - \lambda, \ldots" /> の 6 個の値のいずれかになる（Proposition 5.1-1）。</li>
                    <li>配景は複比を保ち、直線束の複比も定まる（Proposition 5.1-2）。</li>
                    <li>複比が <InlineMath math="-1" /> の 4 点が調和点列で、完全四角形から作図できる（Theorem 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
