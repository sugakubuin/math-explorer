import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PappusPascalBrianchon() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                デザルグの定理に続く射影幾何の古典的な定理が、パッポスの定理（4 世紀）とパスカルの定理（1640 年）です。パッポスの定理は 2 本の直線上の 6 点についての定理、パスカルの定理は二次曲線上の 6 点についての定理で、前者は後者の退化した場合に当たります。この節では、パッポスの定理をアフィン座標で証明し、パスカルの定理を、二次曲線上の複比に関するシュタイナーの補題から導きます。さらに、双対原理を使って、パスカルの定理の双対であるブリアンションの定理を得ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パッポスの定理</h2>

            <p className="leading-relaxed">
                2 本の直線上に 3 点ずつをとり、たすき掛けに結んでできる 3 つの交点を考えます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (パッポスの定理)">
                <p>相異なる 2 直線 <InlineMath math="\ell, m" /> の交点を <InlineMath math="O" /> とする。<InlineMath math="\ell" /> 上に <InlineMath math="O" /> と異なる相異なる 3 点 <InlineMath math="A, B, C" />、<InlineMath math="m" /> 上に <InlineMath math="O" /> と異なる相異なる 3 点 <InlineMath math="A', B', C'" /> をとる。このとき、3 点</p>
                <BlockMath math="X = AB' \cap A'B, \quad Y = AC' \cap A'C, \quad Z = BC' \cap B'C" />
                <p>は一直線上にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = Y" /> ならば 2 点は常に共線であるから、<InlineMath math="X \neq Y" /> とする。なお、直線 <InlineMath math="AB'" /> と <InlineMath math="A'B" /> が一致すると、この直線が <InlineMath math="\ell" /> と <InlineMath math="A" /> および <InlineMath math="B" /> で交わることになり矛盾するので、<InlineMath math="X, Y, Z" /> は定義される。</p>
                <p>6 点 <InlineMath math="A, B, C, A', B', C'" /> は直線 <InlineMath math="XY" /> 上にない。実際、<InlineMath math="A \in XY" /> とすると、直線 <InlineMath math="XY" /> は <InlineMath math="A" /> と <InlineMath math="X \in AB'" />、<InlineMath math="Y \in AC'" /> を通るので、<InlineMath math="A \neq X" /> なら <InlineMath math="AB' = XY = AC'" /> となり <InlineMath math="B' = C'" /> に反する。<InlineMath math="A = X" /> なら <InlineMath math="A \in A'B" /> で、<InlineMath math="A'B" /> は <InlineMath math="\ell" /> と <InlineMath math="B" /> のみで交わるので <InlineMath math="A = B" /> となり矛盾する。他の 5 点も同様である。</p>
                <p>射影変換（Theorem 4.3-1）で直線 <InlineMath math="XY" /> を無限遠直線に移す。射影変換は共線性と交点を保つので、以下では <InlineMath math="X, Y" /> が無限遠点で、6 点がすべて有限の点であるとしてよい。このとき <InlineMath math="AB' \parallel A'B" />、<InlineMath math="AC' \parallel A'C" /> であり、示すべきことは <InlineMath math="BC' \parallel B'C" /> である（<InlineMath math="Z" /> が無限遠直線 <InlineMath math="XY" /> 上にあることに当たる）。</p>
                <p>(i) <InlineMath math="O" /> が有限の点のとき。<InlineMath math="O" /> を原点にとり、<InlineMath math="\ell, m" /> の方向ベクトルを <InlineMath math="u, v" />（一次独立）として、<InlineMath math="A = au" />、<InlineMath math="B = bu" />、<InlineMath math="C = cu" />、<InlineMath math="A' = a'v" />、<InlineMath math="B' = b'v" />、<InlineMath math="C' = c'v" /> とおく（係数はすべて <InlineMath math="0" /> でない）。<InlineMath math="AB'" /> の方向 <InlineMath math="b'v - au" /> と <InlineMath math="A'B" /> の方向 <InlineMath math="bu - a'v" /> が平行であるための条件は、係数の行列式が <InlineMath math="0" /> であること、すなわち</p>
                <BlockMath math="aa' - bb' = 0" />
                <p>である。同様に <InlineMath math="AC' \parallel A'C" /> から <InlineMath math="aa' = cc'" /> を得る。よって <InlineMath math="bb' = cc'" /> で、これは <InlineMath math="BC'" /> の方向 <InlineMath math="c'v - bu" /> と <InlineMath math="B'C" /> の方向 <InlineMath math="cu - b'v" /> が平行であるための条件である。</p>
                <p>(ii) <InlineMath math="O" /> が無限遠点のとき（<InlineMath math="\ell \parallel m" />）。共通の方向ベクトルを <InlineMath math="u" /> とし、<InlineMath math="A = P + au" />、<InlineMath math="B = P + bu" />、<InlineMath math="C = P + cu" />、<InlineMath math="A' = Q + a'u" />、<InlineMath math="B' = Q + b'u" />、<InlineMath math="C' = Q + c'u" /> とおく。<InlineMath math="w = Q - P" /> は <InlineMath math="u" /> と一次独立である。<InlineMath math="AB'" /> の方向 <InlineMath math="w + (b' - a)u" /> と <InlineMath math="A'B" /> の方向 <InlineMath math="-w + (b - a')u" /> が平行であるための条件は、<InlineMath math="w" /> の係数を <InlineMath math="1, -1" /> にそろえたとき <InlineMath math="u" /> の係数の和が <InlineMath math="0" /> になること、すなわち</p>
                <BlockMath math="b + b' = a + a'" />
                <p>である。同様に <InlineMath math="AC' \parallel A'C" /> から <InlineMath math="c + c' = a + a'" />。よって <InlineMath math="b + b' = c + c'" /> で、これは <InlineMath math="BC' \parallel B'C" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (数値例)">
                <p><InlineMath math="A = (1, 0)" />、<InlineMath math="B = (2, 0)" />、<InlineMath math="C = (3, 0)" /> と <InlineMath math="A' = (0, 1)" />、<InlineMath math="B' = (0, 2)" />、<InlineMath math="C' = (0, 3)" /> をとる。<InlineMath math="AB' : 2x + y = 2" /> と <InlineMath math="A'B : x + 2y = 2" /> から <InlineMath math="X = (2/3, 2/3)" />。<InlineMath math="AC' : 3x + y = 3" /> と <InlineMath math="A'C : x + 3y = 3" /> から <InlineMath math="Y = (3/4, 3/4)" />。<InlineMath math="BC' : 3x + 2y = 6" /> と <InlineMath math="B'C : 2x + 3y = 6" /> から <InlineMath math="Z = (6/5, 6/5)" />。3 点はすべて直線 <InlineMath math="y = x" /> 上にある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次曲線に関する定理</h2>

            <p className="leading-relaxed">
                次に、直線の組の代わりに、二次曲線上の点を考えます。射影平面での二次曲線は、斉次座標の二次式で定義されます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (射影二次曲線)">
                <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> において、零でない 3 次実対称行列 <InlineMath math="A" /> に対し、</p>
                <BlockMath math="C = \{\, [x] \in \mathbb{P}^2(\mathbb{R}) : x^{\mathsf{T}}Ax = 0 \,\}" />
                <p>を<b>射影二次曲線（projective conic）</b>という。<InlineMath math="\det A \neq 0" /> のとき<b>非退化（nondegenerate）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (射影二次曲線の例)">
                <p><InlineMath math="xz - y^2 = 0" /> は、行列</p>
                <BlockMath math="A = \begin{pmatrix} 0 & 0 & 1/2 \\ 0 & -1 & 0 \\ 1/2 & 0 & 0 \end{pmatrix}" />
                <p>に対する <InlineMath math="x^{\mathsf{T}}Ax = 0" /> であり、<InlineMath math="\det A = 1/4 \neq 0" /> なので非退化である。アフィン部分 <InlineMath math="x = 1" /> では、放物線 <InlineMath math="z = y^2" /> を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                空でない非退化二次曲線は、すべてこの例と同じ形に射影変換で移せます。これは、パスカルの定理の証明に必要な、パラメータ表示を与えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (非退化二次曲線の標準形とパラメータ表示)">
                <p>(1) 空でない非退化射影二次曲線は、射影変換により次の曲線に移る。</p>
                <BlockMath math="xz = y^2" />
                <p>この曲線の点は、<InlineMath math="t \in \mathbb{R}" /> を用いて次のように表される。</p>
                <BlockMath math="[1 : t : t^2] \quad (t \in \mathbb{R}), \qquad [0 : 0 : 1]" />
                <p>(2) 非退化二次曲線と直線との交点は、高々 2 個である。特に、曲線上のどの 3 点も共線でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 実対称行列 <InlineMath math="A" /> は、可逆行列 <InlineMath math="P" /> により <InlineMath math="P^{\mathsf{T}}AP" /> が対角成分 <InlineMath math="\pm 1, 0" /> の対角行列になる（2-1 線形代数学II の Theorem 12.4-1）。<InlineMath math="\det A \neq 0" /> より対角成分はすべて <InlineMath math="\pm 1" /> で、符号数は <InlineMath math="(3, 0)" />、<InlineMath math="(0, 3)" />、<InlineMath math="(2, 1)" />、<InlineMath math="(1, 2)" /> のいずれかである。<InlineMath math="(3, 0)" /> と <InlineMath math="(0, 3)" /> では <InlineMath math="x^{\mathsf{T}}Ax" /> が定値で、<InlineMath math="x \neq 0" /> のとき <InlineMath math="0" /> にならないので、曲線は空である。よって符号数は <InlineMath math="(2, 1)" /> または <InlineMath math="(1, 2)" /> であり、<InlineMath math="A" /> を <InlineMath math="-A" /> に取り替えて（同じ曲線を与える）<InlineMath math="(2, 1)" /> としてよい。座標 <InlineMath math="[X : Y : Z] = [P^{-1}x]" /> で、曲線は <InlineMath math="X^2 + Y^2 = Z^2" /> となる。</p>
                <p>ここで <InlineMath math="Y^2 = Z^2 - X^2 = (Z - X)(Z + X)" /> であるから、可逆な座標変換 <InlineMath math="x' = Z - X" />、<InlineMath math="y' = Y" />、<InlineMath math="z' = Z + X" /> により、曲線は <InlineMath math="x'z' = y'^2" /> となる。この曲線の点 <InlineMath math="[x : y : z]" /> で <InlineMath math="x \neq 0" /> のものは、<InlineMath math="x = 1" /> と正規化すると <InlineMath math="z = y^2" /> で、<InlineMath math="[1 : t : t^2]" /> の形になる。<InlineMath math="x = 0" /> なら <InlineMath math="y = 0" /> で、点は <InlineMath math="[0 : 0 : 1]" /> のみである。</p>
                <p>(2) 射影変換は直線を直線に移すので、<InlineMath math="xz = y^2" /> で示せばよい。直線 <InlineMath math="\alpha x + \beta y + \gamma z = 0" /> が <InlineMath math="[1 : t : t^2]" /> を通る条件は <InlineMath math="\alpha + \beta t + \gamma t^2 = 0" /> である。<InlineMath math="\gamma \neq 0" /> なら <InlineMath math="t" /> の解は高々 2 個で、<InlineMath math="[0 : 0 : 1]" /> は直線上にない。<InlineMath math="\gamma = 0" /> なら <InlineMath math="(\alpha, \beta) \neq (0, 0)" /> で <InlineMath math="t" /> の解は高々 1 個、これに <InlineMath math="[0 : 0 : 1]" /> を加えても高々 2 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この曲線の 1 点 <InlineMath math="P" /> から他の点を見たときの 4 直線の複比は、点の位置によらずパラメータの複比で決まります。ここでは、直線の座標（線座標）を用います。直線 <InlineMath math="\{ax + by + cz = 0\}" /> の線座標は <InlineMath math="(a, b, c)" /> で、2 点を通る直線の線座標は 2 点の外積である（Proposition 4.4-2）。
            </p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (パラメータによる複比（シュタイナー）)">
                <p><InlineMath math="C : xz = y^2" /> 上の点 <InlineMath math="P = [1 : p : p^2]" /> と、<InlineMath math="C" /> 上の相異なる 4 点 <InlineMath math="T_i = [1 : t_i : t_i^2]" />（<InlineMath math="t_i \neq p" />）に対し、<InlineMath math="P" /> から見た 4 直線 <InlineMath math="PT_1, PT_2, PT_3, PT_4" /> の複比は、<InlineMath math="P" /> によらず次に等しい。</p>
                <BlockMath math="(PT_1, PT_2; PT_3, PT_4) = (t_1, t_2; t_3, t_4)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>外積を計算すると</p>
                <BlockMath math="(1, p, p^2) \times (1, t, t^2) = (t - p)\bigl(pt,\, -(p + t),\, 1\bigr)" />
                <p>である。したがって直線 <InlineMath math="PT" />（<InlineMath math="T = [1 : t : t^2]" />）の線座標は</p>
                <BlockMath math="u + t\,v, \qquad u = (0, -p, 1), \quad v = (p, -1, 0)" />
                <p>で、<InlineMath math="t" /> の 1 次式である。<InlineMath math="P" /> を通らない直線 <InlineMath math="m" /> の線座標を <InlineMath math="n" /> とすると、<InlineMath math="PT" /> と <InlineMath math="m" /> の交点は <InlineMath math="n \times (u + t v) = n \times u + t\,(n \times v)" /> で、<InlineMath math="t" /> の 1 次式である。異なる <InlineMath math="t" /> に対する 2 直線は <InlineMath math="P" /> を通らない直線 <InlineMath math="m" /> と異なる点で交わるので、<InlineMath math="n \times u" /> と <InlineMath math="n \times v" /> は一次独立であり、<InlineMath math="t \mapsto (\text{交点})" /> は <InlineMath math="\mathbb{P}^1" /> から <InlineMath math="m" /> への射影変換である。射影変換は複比を保つので（Theorem 5.1-1）、4 直線の複比は <InlineMath math="(t_1, t_2; t_3, t_4)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題では <InlineMath math="P" /> が <InlineMath math="[0 : 0 : 1]" /> でない場合を扱いましたが、一般の場合も、パラメータの平行移動 <InlineMath math="t \mapsto t + k" /> に対応する射影変換 <InlineMath math="(x, y, z) \mapsto (x, y + kx, z + 2ky + k^2x)" /> が <InlineMath math="C" /> を保つので、いつでも <InlineMath math="[0 : 0 : 1]" /> を避けることができます。もう 1 つ、パスカルの定理の証明で必要な補題を示します。
            </p>

            <ContentBox type="lemma" title="Lemma 5.3-2 (配景の判定)">
                <p>相異なる 2 直線 <InlineMath math="\ell, m" /> の間の射影変換 <InlineMath math="f : \ell \to m" /> が、交点 <InlineMath math="O = \ell \cap m" /> を固定する（<InlineMath math="f(O) = O" />）ならば、<InlineMath math="f" /> は配景である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\ell" /> 上に、<InlineMath math="O" /> と異なる 2 点 <InlineMath math="P, Q" /> をとる。<InlineMath math="f" /> は単射で <InlineMath math="f(O) = O" /> なので、<InlineMath math="f(P), f(Q) \neq O" /> であり、直線 <InlineMath math="Pf(P)" /> と <InlineMath math="Qf(Q)" /> は、どちらも <InlineMath math="\ell" /> とも <InlineMath math="m" /> とも異なる。2 直線が一致すると <InlineMath math="P, Q" /> を通るので <InlineMath math="\ell" /> に一致してしまい矛盾するから、交点 <InlineMath math="S = Pf(P) \cap Qf(Q)" /> が定まる。<InlineMath math="S \in \ell" /> なら、直線 <InlineMath math="Pf(P)" /> が <InlineMath math="\ell" /> と交わるのは <InlineMath math="P" /> のみ、直線 <InlineMath math="Qf(Q)" /> が <InlineMath math="\ell" /> と交わるのは <InlineMath math="Q" /> のみなので <InlineMath math="P = S = Q" /> となり矛盾する。よって <InlineMath math="S \notin \ell" />、同様に <InlineMath math="S \notin m" /> である。</p>
                <p><InlineMath math="S" /> を中心とする配景 <InlineMath math="g : \ell \to m" /> は射影変換で（Proposition 5.1-2）、<InlineMath math="O, P, Q" /> を <InlineMath math="O, f(P), f(Q)" /> に移す。射影変換は 3 点の像で決まるから（Theorem 4.3-1）、<InlineMath math="f = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                これらを用いて、パスカルの定理を証明します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (パスカルの定理)">
                <p>非退化射影二次曲線上の相異なる 6 点 <InlineMath math="A, B, C, D, E, F" /> に対し、3 点</p>
                <BlockMath math="X = AB \cap DE, \quad Y = BC \cap EF, \quad Z = CD \cap FA" />
                <p>は一直線上にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>曲線上のどの 3 点も共線でない（Proposition 5.3-1 (2)）ので、以下に現れる直線の交点は定義され、考える 4 点はそれぞれ相異なる。Proposition 5.3-1 (1) により、曲線を <InlineMath math="xz = y^2" /> としてよい。</p>
                <p>点 <InlineMath math="A" /> から見た 4 直線 <InlineMath math="AB, AC, AD, AF" /> の複比と、点 <InlineMath math="E" /> から見た 4 直線 <InlineMath math="EB, EC, ED, EF" /> の複比は、どちらも <InlineMath math="(t_B, t_C; t_D, t_F)" /> に等しい（Lemma 5.3-1）。前者を直線 <InlineMath math="CD" /> で切ると、4 点 <InlineMath math="P_1 = AB \cap CD" />、<InlineMath math="C" />、<InlineMath math="D" />、<InlineMath math="Z = AF \cap CD" /> が得られ、後者を直線 <InlineMath math="BC" /> で切ると、4 点 <InlineMath math="B" />、<InlineMath math="C" />、<InlineMath math="Q = ED \cap BC" />、<InlineMath math="Y = EF \cap BC" /> が得られる。したがって（Proposition 5.1-2）</p>
                <BlockMath math="(P_1, C; D, Z) = (B, C; Q, Y)" />
                <p>が成り立つ。</p>
                <p>射影変換 <InlineMath math="h : CD \to BC" /> を、<InlineMath math="P_1, C, D" /> をそれぞれ <InlineMath math="B, C, Q" /> に移すものとする（Theorem 4.3-1）。複比は <InlineMath math="h" /> で保たれるので、<InlineMath math="(B, C; Q, h(Z)) = (P_1, C; D, Z) = (B, C; Q, Y)" /> である。複比は第 4 の点について単射であるから、<InlineMath math="h(Z) = Y" /> を得る。</p>
                <p><InlineMath math="h" /> は交点 <InlineMath math="C = CD \cap BC" /> を固定するので、Lemma 5.3-2 により、ある点 <InlineMath math="S" /> を中心とする配景である。したがって <InlineMath math="S" /> は、直線 <InlineMath math="P_1B = AB" /> と直線 <InlineMath math="DQ = DE" /> の上にあり、<InlineMath math="S = AB \cap DE = X" /> である。さらに <InlineMath math="S" /> は直線 <InlineMath math="ZY" /> 上にあるから、<InlineMath math="X, Y, Z" /> は共線である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (数値例)">
                <p><InlineMath math="xz = y^2" /> 上の、パラメータ <InlineMath math="0, 1, 2, -1, -2, 3" /> の点を、順に <InlineMath math="A, B, C, D, E, F" /> とする。アフィン座標 <InlineMath math="(y, z)" />（<InlineMath math="x = 1" />）では <InlineMath math="A = (0, 0)" />、<InlineMath math="B = (1, 1)" />、<InlineMath math="C = (2, 4)" />、<InlineMath math="D = (-1, 1)" />、<InlineMath math="E = (-2, 4)" />、<InlineMath math="F = (3, 9)" /> である。パラメータ <InlineMath math="s, t" /> の 2 点を通る弦は <InlineMath math="z = (s + t)y - st" /> と表されるので、<InlineMath math="AB : z = y" />、<InlineMath math="DE : z = -3y - 2" />、<InlineMath math="BC : z = 3y - 2" />、<InlineMath math="EF : z = y + 6" />、<InlineMath math="CD : z = y + 2" />、<InlineMath math="FA : z = 3y" /> である。</p>
                <p>これらから <InlineMath math="X = (-1/2, -1/2)" />、<InlineMath math="Y = (4, 10)" />、<InlineMath math="Z = (1, 3)" /> を得る。<InlineMath math="XZ" /> の傾きは <InlineMath math="\dfrac{3 + 1/2}{1 + 1/2} = \dfrac{7}{3}" />、<InlineMath math="XY" /> の傾きは <InlineMath math="\dfrac{10 + 1/2}{4 + 1/2} = \dfrac{7}{3}" /> で一致し、3 点は共線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                パスカルの定理の双対がブリアンションの定理です。そのために、二次曲線の接線を定義し、接線全体がつくる図形を調べます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-2 (接線)">
                <p>射影二次曲線 <InlineMath math="C" /> とちょうど 1 点のみで交わる直線を、<InlineMath math="C" /> の<b>接線（tangent line）</b>という。その交点を<b>接点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (接線の例)">
                <p><InlineMath math="C : xz = y^2" /> 上の点 <InlineMath math="p = [1 : 1 : 1]" /> を通る直線 <InlineMath math="x - 2y + z = 0" /> と <InlineMath math="C" /> の交点は、<InlineMath math="[1 : t : t^2]" /> に対して <InlineMath math="1 - 2t + t^2 = (t - 1)^2 = 0" /> より <InlineMath math="t = 1" /> のみで、<InlineMath math="[0 : 0 : 1]" /> は直線上にない。したがってこの直線は <InlineMath math="p" /> での接線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                接線は、曲線の行列 <InlineMath math="A" /> から計算でき、接線全体も二次曲線をなします。
            </p>

            <ContentBox type="lemma" title="Lemma 5.3-3 (接線と双対二次曲線)">
                <p>非退化な射影二次曲線 <InlineMath math="C : x^{\mathsf{T}}Ax = 0" /> が空でないとする。<InlineMath math="p \in C" /> での接線の線座標は <InlineMath math="Ap" /> である。また、<InlineMath math="C" /> の接線全体は、線座標のなす双対射影平面 <InlineMath math="(\mathbb{P}^2)^*" /> で、非退化な二次曲線</p>
                <BlockMath math="\ell^{\mathsf{T}}A^{-1}\ell = 0" />
                <p>をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in C" /> とし、直線 <InlineMath math="L_p = \{x : x^{\mathsf{T}}Ap = 0\}" /> を考える（線座標は <InlineMath math="Ap" />）。<InlineMath math="p^{\mathsf{T}}Ap = 0" /> より <InlineMath math="p \in L_p" /> である。<InlineMath math="L_p" /> 上の点のうち <InlineMath math="C" /> 上のものは高々 2 個なので（Proposition 5.3-1 (2)）、<InlineMath math="C" /> 上にない点 <InlineMath math="q \in L_p" /> がとれる。<InlineMath math="q^{\mathsf{T}}Ap = 0" /> より</p>
                <BlockMath math="(p + tq)^{\mathsf{T}}A(p + tq) = t^2\, q^{\mathsf{T}}Aq" />
                <p>で、<InlineMath math="q^{\mathsf{T}}Aq \neq 0" /> であるから、これが <InlineMath math="0" /> になるのは <InlineMath math="t = 0" /> のときのみである。<InlineMath math="L_p" /> 上の点は <InlineMath math="p + tq" /> または <InlineMath math="q" /> の形で、<InlineMath math="q \notin C" /> なので、<InlineMath math="L_p \cap C = \{p\}" /> となり、<InlineMath math="L_p" /> は接線である。</p>
                <p><InlineMath math="p" /> を通る他の直線 <InlineMath math="\ell" /> では、<InlineMath math="\ell" /> 上の <InlineMath math="p" /> と異なる点 <InlineMath math="q" /> は <InlineMath math="L_p" /> 上になく、<InlineMath math="q^{\mathsf{T}}Ap \neq 0" /> で</p>
                <BlockMath math="(p + tq)^{\mathsf{T}}A(p + tq) = t\,(2q^{\mathsf{T}}Ap + t\,q^{\mathsf{T}}Aq)" />
                <p>となる。<InlineMath math="q^{\mathsf{T}}Aq \neq 0" /> なら <InlineMath math="t = 0" /> と <InlineMath math="t = -2q^{\mathsf{T}}Ap / q^{\mathsf{T}}Aq \neq 0" /> の 2 点で、<InlineMath math="q^{\mathsf{T}}Aq = 0" /> なら <InlineMath math="q \in C" /> を加えた 2 点で交わるので、<InlineMath math="\ell" /> は接線でない。したがって <InlineMath math="p" /> での接線は <InlineMath math="L_p" /> のみである。</p>
                <p>接線は、その接点 <InlineMath math="p \in C" /> を用いて <InlineMath math="\ell = Ap" /> と書ける。このとき <InlineMath math="\ell^{\mathsf{T}}A^{-1}\ell = p^{\mathsf{T}}AA^{-1}Ap = p^{\mathsf{T}}Ap = 0" /> である。逆に <InlineMath math="\ell^{\mathsf{T}}A^{-1}\ell = 0" /> なら、<InlineMath math="p = A^{-1}\ell" /> は <InlineMath math="p^{\mathsf{T}}Ap = \ell^{\mathsf{T}}A^{-1}\ell = 0" /> を満たし、<InlineMath math="p \in C" /> かつ <InlineMath math="\ell = Ap" /> は <InlineMath math="p" /> での接線である。<InlineMath math="A^{-1}" /> も対称で <InlineMath math="\det A^{-1} \neq 0" /> なので、接線全体は <InlineMath math="(\mathbb{P}^2)^*" /> の非退化な二次曲線をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題により、接線を「点」とみなすと、接線全体は双対平面の非退化二次曲線上の点になります。ここにパスカルの定理を適用すれば、次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (ブリアンションの定理)">
                <p>空でない非退化射影二次曲線の相異なる 6 本の接線 <InlineMath math="\ell_1, \ldots, \ell_6" /> に対し、頂点 <InlineMath math="v_i = \ell_i \cap \ell_{i+1}" />（<InlineMath math="\ell_7 = \ell_1" />）をとると、対頂点を結ぶ 3 本の対角線 <InlineMath math="v_1v_4" />、<InlineMath math="v_2v_5" />、<InlineMath math="v_3v_6" /> は 1 点で交わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.3-3 により、<InlineMath math="\ell_1, \ldots, \ell_6" /> は、双対平面 <InlineMath math="(\mathbb{P}^2)^*" /> の非退化二次曲線 <InlineMath math="C^*" /> 上の相異なる 6 点である。<InlineMath math="(\mathbb{P}^2)^*" /> を射影平面と見て Theorem 5.3-2 を適用すると、3 点 <InlineMath math="(\ell_1\ell_2) \cap (\ell_4\ell_5)" />、<InlineMath math="(\ell_2\ell_3) \cap (\ell_5\ell_6)" />、<InlineMath math="(\ell_3\ell_4) \cap (\ell_6\ell_1)" /> は共線である。ここで、<InlineMath math="(\mathbb{P}^2)^*" /> の「2 点 <InlineMath math="\ell_i, \ell_{i+1}" /> を通る直線」は、元の平面の点 <InlineMath math="v_i = \ell_i \cap \ell_{i+1}" /> に当たり（Proposition 4.4-1）、2 つの「直線」の交点は、元の平面の 2 点を結ぶ直線である。したがって上の 3 点は直線 <InlineMath math="v_1v_4" />、<InlineMath math="v_2v_5" />、<InlineMath math="v_3v_6" /> に当たり、それらが一直線上にあることは、元の平面で 3 直線が共点であることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                パスカルの定理の歴史と、パッポスの定理との関係を補足します。
            </p>

            <ContentBox type="remark" title="パスカルの神秘の六角形とパッポスの定理">
                <p>パスカルは 16 歳のときにこの定理を発見し、「神秘の六角形（hexagrammum mysticum）」と呼びました。6 点の順番を入れ替えると、同じ 6 点から 60 本のパスカル線が得られます。二次曲線が 2 直線に退化した場合を考えると、パスカルの定理はパッポスの定理に一致します。したがってパッポスの定理は、パスカルの定理の特別な場合と見ることができます。また、ブリアンションの定理は、双対原理により、パスカルの定理と同値です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2 直線上の 3 点ずつをたすき掛けに結んだ 3 つの交点は共線である（Theorem 5.3-1：パッポス）。</li>
                    <li>空でない非退化射影二次曲線は <InlineMath math="xz = y^2" /> に移り、<InlineMath math="[1 : t : t^2]" /> でパラメータ表示される（Proposition 5.3-1）。</li>
                    <li>二次曲線上の点から他の 4 点を見た 4 直線の複比は、見る点によらない（Lemma 5.3-1：シュタイナー）。</li>
                    <li>二次曲線上の 6 点がつくる 3 つの交点は共線である（Theorem 5.3-2：パスカル）。</li>
                    <li>接線全体は双対平面の二次曲線で、これにパスカルの定理を適用するとブリアンションの定理が得られる（Theorem 5.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
