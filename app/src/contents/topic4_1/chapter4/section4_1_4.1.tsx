import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_2 } from '../figures/Figures';

export default function HahnBanachExtension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数解析を支える基本定理が、本章で扱う4つの定理です。最初のハーン＝バナッハの定理は、部分空間で定義された線形汎関数を、大きさを増やさずに全体へ延長できることを述べます。これによって、ノルム空間には十分多くの連続線形汎関数があることがわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実ベクトル空間での拡張定理</h2>
            <p className="leading-relaxed">延長で保ちたい評価を一般的に述べるために、ノルムより弱い条件の関数を使います。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (劣線形汎関数)">
                <p>実ベクトル空間 <InlineMath math="X" /> 上の関数 <InlineMath math="p : X \to \mathbb{R}" /> が、任意の <InlineMath math="x, y \in X" /> と <InlineMath math="t \ge 0" /> に対して <InlineMath math="p(tx) = t\,p(x)" /> と</p>
                <BlockMath math="p(x + y) \le p(x) + p(y)" />
                <p>を満たすとき、<InlineMath math="p" /> を<b>劣線形汎関数（sublinear functional）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (劣線形汎関数の例)">
                <p>ノルムと、その定数倍 <InlineMath math="p(x) = C\|x\|" />（<InlineMath math="C \ge 0" />）は劣線形である。<InlineMath math="\ell^\infty" />（実数列）上の <InlineMath math="\displaystyle p(x) = \limsup_n x_n" /> も劣線形だが、<InlineMath math="p(-x) = p(x)" /> とは限らず、値は負にもなる。</p>
            </ContentBox>
            <p className="leading-relaxed">この劣線形汎関数を上からの抑えとして、延長定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (ハーン＝バナッハの拡張定理)">
                <p><InlineMath math="X" /> を実ベクトル空間、<InlineMath math="p" /> をその上の劣線形汎関数、<InlineMath math="M" /> を部分空間とする。線形汎関数 <InlineMath math="f : M \to \mathbb{R}" /> が <InlineMath math="M" /> 上で <InlineMath math="f \le p" /> を満たすならば、線形汎関数 <InlineMath math="F : X \to \mathbb{R}" /> で、<InlineMath math="M" /> 上 <InlineMath math="F = f" /> かつ <InlineMath math="X" /> 全体で</p>
                <BlockMath math="F(x) \le p(x)" />
                <p>を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>1次元の延長。</b> <InlineMath math="x_0 \notin M" /> とする。<InlineMath math="F(m + t x_0) = f(m) + tc" /> が <InlineMath math="p" /> 以下となる実数 <InlineMath math="c" /> を探す。任意の <InlineMath math="m, m' \in M" /> に対し</p>
                <BlockMath math="\begin{aligned} f(m) + f(m') &\le p(m + m') \\ &\le p(m - x_0) + p(m' + x_0) \end{aligned}" />
                <p>なので</p>
                <BlockMath math="\begin{aligned} &\sup_{m \in M} \bigl(f(m) - p(m - x_0)\bigr) \\ &\quad \le \inf_{m' \in M} \bigl(p(m' + x_0) - f(m')\bigr) \end{aligned}" />
                <p>が成り立つ。この間に <InlineMath math="c" /> をとる。<InlineMath math="t > 0" /> のとき、右側の不等式を <InlineMath math="m' = m/t" /> に使って <InlineMath math="t" /> 倍すると <InlineMath math="f(m) + tc \le p(m + tx_0)" /> を得る。<InlineMath math="t < 0" /> のときは左側の不等式を <InlineMath math="m/|t|" /> に使って <InlineMath math="|t|" /> 倍すればよい。</p>
                <p><b>ツォルンの補題。</b> <InlineMath math="f" /> の延長 <InlineMath math="g" /> で定義域 <InlineMath math="D(g)" /> 上 <InlineMath math="g \le p" /> を満たすもの全体に、延長の関係で順序を入れる。全順序部分集合は、定義域の和集合上に自然に定まる汎関数を上界にもつ。ツォルンの補題（2-4 素朴集合論 の Theorem 6.2-1）より極大元 <InlineMath math="F" /> がある。もし <InlineMath math="D(F) \ne X" /> なら、1次元の延長によって真に大きい元が作れて極大性に反する。よって <InlineMath math="D(F) = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1次元の延長で <InlineMath math="c" /> の選び方に幅があるので、延長は一般に一意ではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルム空間での形</h2>
            <p className="leading-relaxed">ノルム空間では、延長で作用素ノルムを保てます。複素の場合は、実部に注目して実の場合に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (ノルムを保つ延長)">
                <p><InlineMath math="X" /> を <InlineMath math="\mathbb{K}" /> 上のノルム空間、<InlineMath math="M" /> を部分空間、<InlineMath math="f \in M^*" /> とする。このとき <InlineMath math="F \in X^*" /> で</p>
                <BlockMath math="F|_M = f, \qquad \|F\| = \|f\|" />
                <p>を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{K} = \mathbb{R}" /> のとき、<InlineMath math="p(x) = \|f\|\,\|x\|" /> に Theorem 4.1-1 を適用する。<InlineMath math="F(x) \le \|f\|\,\|x\|" /> と <InlineMath math="-F(x) = F(-x) \le \|f\|\,\|x\|" /> より <InlineMath math="\|F\| \le \|f\|" /> である。<InlineMath math="F" /> は <InlineMath math="f" /> の延長なので <InlineMath math="\|F\| \ge \|f\|" /> である。</p>
                <p><InlineMath math="\mathbb{K} = \mathbb{C}" /> のとき、<InlineMath math="u = \mathrm{Re}\, f" /> は実線形で <InlineMath math="|u(x)| \le \|f\|\,\|x\|" /> であり、<InlineMath math="f(x) = u(x) - iu(ix)" /> が成り立つ。実の場合により、<InlineMath math="u" /> を <InlineMath math="\|U\| \le \|f\|" /> の実線形汎関数 <InlineMath math="U" /> に延長し、<InlineMath math="F(x) = U(x) - iU(ix)" /> とおく。<InlineMath math="F(ix) = iF(x)" /> が確かめられるので <InlineMath math="F" /> は複素線形で、<InlineMath math="M" /> 上 <InlineMath math="F = f" /> である。<InlineMath math="x" /> に対し <InlineMath math="|F(x)| = e^{i\theta}F(x)" /> となる <InlineMath math="\theta" /> をとると、左辺は実数なので</p>
                <BlockMath math="|F(x)| = F(e^{i\theta}x) = U(e^{i\theta}x) \le \|f\|\,\|x\|" />
                <p>となる。よって <InlineMath math="\|F\| = \|f\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実際に、ノルムを保つ延長が無数にある例を確かめます。</p>

            <ContentBox type="example" title="Example 4.1-2 (延長が一意でない例)">
                <p><InlineMath math="X = \mathbb{R}^2" /> に <InlineMath math="\|\cdot\|_1" /> を与え、<InlineMath math="M = \{(t, 0)\}" />、<InlineMath math="f(t,0) = t" /> とする。<InlineMath math="\|f\| = 1" /> である。<InlineMath math="F(x_1, x_2) = x_1 + c x_2" /> のノルムは <InlineMath math="\max(1, |c|)" /> なので、<InlineMath math="|c| \le 1" /> のすべての <InlineMath math="c" /> がノルムを保つ延長を与える。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="\ell^1" /> ノルムでの延長 <InlineMath math="F=x_1+cx_2" />。</>}>
                <Fig4_1_2 />
            </Figure>
            <p className="leading-relaxed">次の例は、拡張定理が具体的に書けない汎関数の存在を保証することを示します。</p>

            <ContentBox type="example" title="Example 4.1-3 (バナッハ極限)">
                <p>実の <InlineMath math="\ell^\infty" /> の、収束列全体の部分空間 <InlineMath math="c" /> 上で <InlineMath math="\displaystyle f(x) = \lim x_n" /> とする。<InlineMath math="\displaystyle p(x) = \limsup_n (x_1 + \cdots + x_n)/n" /> は劣線形で、<InlineMath math="c" /> 上で <InlineMath math="f = p" /> である。Theorem 4.1-1 により、<InlineMath math="f" /> は <InlineMath math="F \le p" /> を満たす <InlineMath math="F" /> に延長できる。<InlineMath math="y = (x_2, x_3, \ldots) - x" /> の部分平均は <InlineMath math="0" /> に収束するので <InlineMath math="p(y) = p(-y) = 0" /> となり、<InlineMath math="F(y) = 0" /> である。つまり <InlineMath math="F" /> はずらしで不変な「一般化された極限」であり、<InlineMath math="x = (1, 0, 1, 0, \ldots)" /> には <InlineMath math="1/2" /> を対応させる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="選択公理との関係">
                <p>上の証明はツォルンの補題を使います。<InlineMath math="X" /> が可分なら、稠密な点列に沿って1次元の延長をくり返し、Theorem 2.3-2 で全体に広げることで、ツォルンの補題を使わずに Theorem 4.1-2 を示せます。応用で現れる多くの空間は可分なので、この形で足ります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣線形汎関数 <InlineMath math="p" /> で抑えられた線形汎関数は、同じ評価を保って全体に延長できる（Theorem 4.1-1）。</li>
                    <li>ノルム空間では、作用素ノルムを変えずに延長できる（Theorem 4.1-2）。</li>
                    <li>延長は一般に一意でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
