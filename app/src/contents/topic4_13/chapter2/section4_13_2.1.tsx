import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakNullstellensatz() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章では、点 <InlineMath math="a" /> に極大イデアル <InlineMath math="\mathfrak{m}_a" /> が対応することを見ました。では逆に、多項式環の極大イデアルは、すべて点から来るでしょうか。言い換えると、<InlineMath math="1" /> を生成しないイデアルは、必ず共通の零点をもつでしょうか。これがヒルベルトの零点定理の出発点です。</p>

            <p className="leading-relaxed">鍵になるのは、有限生成代数を、多項式環の上の有限な拡大として表すネーターの正規化定理です。変数をうまく取り替えると、複雑な環も、自由な変数と、その上で整な元とに分けられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター正規化定理</h2>

            <ContentBox type="theorem" title="Theorem 2.1-1 (ネーター正規化定理)">
                <p>無限体 <InlineMath math="K" /> 上の有限生成代数 <InlineMath math="A" /> には、<InlineMath math="K" /> 上代数的独立な元 <InlineMath math="y_1, \ldots, y_d" /> で、<InlineMath math="A" /> が <InlineMath math="K[y_1, \ldots, y_d]" /> 上有限となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = K[x_1, \ldots, x_n]" /> の生成元の個数 <InlineMath math="n" /> に関する帰納法を使う。<InlineMath math="x_1, \ldots, x_n" /> が代数的独立なら明らかである。そうでなければ、<InlineMath math="f(x_1, \ldots, x_n) = 0" /> となる次数 <InlineMath math="N" /> の多項式 <InlineMath math="f \neq 0" /> がある。<InlineMath math="z_i = x_i - c_i x_n" />（<InlineMath math="i < n" />）とおくと、次が成り立つ。</p>
                <BlockMath math="f(z_1 + c_1 x_n, \ldots, x_n) = 0" />
                <p className="mt-2">左辺の <InlineMath math="x_n^N" /> の係数は、<InlineMath math="f" /> の最高次の斉次部分 <InlineMath math="f_N" /> の値 <InlineMath math="f_N(c_1, \ldots, c_{n-1}, 1)" /> である。<InlineMath math="K" /> は無限体なので、これが <InlineMath math="0" /> でない <InlineMath math="c_i" /> がある。よって <InlineMath math="x_n" /> は <InlineMath math="K[z_1, \ldots, z_{n-1}]" /> 上整である。帰納法により <InlineMath math="K[z_1, \ldots, z_{n-1}]" /> はある多項式環上有限で、<InlineMath math="A" /> もそうである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理では、変数の 1 次式（または適当な冪を加えたもの）への取り替えで、自由な部分を作ります。体が無限なら 1 次の取り替えで足ります。代数閉体は無限体なので、<InlineMath math="k" /> に対していつでもこの形が使えます。</p>

            <p className="leading-relaxed">取り替えがなぜ必要かは、双曲線を見るとわかります。</p>

            <ContentBox type="example" title="Example 2.1-1 (双曲線の正規化)">
                <p><InlineMath math="A = k[x, y]/(x y - 1)" /> は、<InlineMath math="x" /> 上有限ではない（<InlineMath math="y = 1/x" />）。<InlineMath math="z = x - y" /> とおくと <InlineMath math="(z + y) y = 1" />、すなわち <InlineMath math="y^2 + z y - 1 = 0" /> なので、<InlineMath math="y" /> は <InlineMath math="k[z]" /> 上整で、<InlineMath math="A" /> は <InlineMath math="k[z]" /> 上有限である。</p>
            </ContentBox>

            <p className="leading-relaxed">座標 <InlineMath math="x" /> への射影では <InlineMath math="x = 0" /> の上に点がありませんが、斜めの方向へ射影すると、どの値の上にも点があります。正規化定理は、幾何の言葉では、代数的集合をアフィン空間の上へ、ファイバーが有限個になるように射影できることを意味します。</p>

            <p className="leading-relaxed">この定理の応用として、零点定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零点定理の弱形</h2>

            <p className="leading-relaxed">零点定理の代数的な核心は、有限生成代数が体になるのは特別な場合だけだ、という事実です。多項式環は無限次元ですが、それが体になることはありません。</p>

            <p className="leading-relaxed">次の補題は、体になる有限生成代数は有限次拡大であることを述べます。正規化定理と、整拡大で体の性質が受け継がれることを組み合わせて示します。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (ザリスキーの補題)">
                <p>体 <InlineMath math="K" /> 上の有限生成代数 <InlineMath math="L" /> が体ならば、<InlineMath math="L" /> は <InlineMath math="K" /> の有限次拡大である（<InlineMath math="K" /> は無限体とする）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 により、<InlineMath math="L" /> は <InlineMath math="K[y_1, \ldots, y_d]" /> 上有限、特に整である。<InlineMath math="L" /> が体なので <InlineMath math="K[y_1, \ldots, y_d]" /> も体である（4-12 可換環論 の Proposition 2.3-1）。よって <InlineMath math="d = 0" /> で、<InlineMath math="L" /> は <InlineMath math="K" /> 上有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数閉体には、自分自身より大きい有限次拡大がありません。したがって極大イデアルによる剰余体は <InlineMath math="k" /> そのものになり、各変数の剰余類が定める値として、点の座標が得られます。こうして、多項式環の極大イデアルがすべて決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (零点定理の弱形)">
                <p><InlineMath math="k" /> を代数閉体とする。<InlineMath math="k[x_1, \ldots, x_n]" /> の極大イデアルは、点 <InlineMath math="a \in \mathbb{A}^n" /> により <InlineMath math="\mathfrak{m}_a = (x_1 - a_1, \ldots, x_n - a_n)" /> の形に書ける。特に、イデアル <InlineMath math="I \neq (1)" /> は零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極大イデアル <InlineMath math="\mathfrak{m}" /> の剰余体 <InlineMath math="L = k[x]/\mathfrak{m}" /> は、Lemma 2.1-1 により <InlineMath math="k" /> の有限次拡大で、<InlineMath math="k" /> は代数閉体なので <InlineMath math="L = k" /> である。<InlineMath math="x_i" /> の像を <InlineMath math="a_i" /> とすると <InlineMath math="\mathfrak{m}_a \subset \mathfrak{m}" /> で、<InlineMath math="\mathfrak{m}_a" /> は極大なので一致する。<InlineMath math="I \neq (1)" /> なら、<InlineMath math="I" /> を含む極大イデアル <InlineMath math="\mathfrak{m}_a" /> があり（3-9 環論 の Theorem 3.3-2）、<InlineMath math="a \in V(I)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の 2 つの主張は、同じことの言い換えです。極大イデアルが点に対応することと、真のイデアルが零点をもつことは、どちらからも他方が導けます。</p>

            <p className="leading-relaxed">代数閉体の仮定を外すと、この結論は成り立ちません。</p>

            <ContentBox type="example" title="Example 2.1-2 (代数閉体の必要性)">
                <p><InlineMath math="\mathbb{R}[x]" /> の <InlineMath math="(x^2 + 1)" /> は極大イデアルだが、<InlineMath math="\mathbb{R}" /> に零点をもたない。<InlineMath math="\mathbb{C}" /> では <InlineMath math="x^2 + 1 = (x - i)(x + i)" /> で、零点 <InlineMath math="\pm i" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (連立方程式の解の判定)">
                <p><InlineMath math="x y - 1 = 0" />、<InlineMath math="x = 0" /> は解をもたない。実際 <InlineMath math="1 = y \cdot x - (x y - 1)" /> なので、<InlineMath math="(x y - 1, x) = (1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱形は、連立代数方程式が解をもつかどうかを、代数的に判定する方法を与えます。解がないことは、<InlineMath math="1" /> が方程式の多項式の組み合わせで書けることと同じです。つまり、解がないことにはいつでも具体的な証拠があります。</p>

            <ContentBox type="remark" title="有限体の場合">
                <p>一般の体では、極大イデアルは代数閉包の点の組の共役類に対応します。数論幾何では、この形の零点定理がいつも使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、正規化定理から弱形の零点定理を導き、点と極大イデアルの対応を完成させました。次の節では、イデアル全体と図形の関係を述べる強形を扱います。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ネーター正規化定理：有限生成代数は多項式環上有限な拡大である。</li>
                    <li>ザリスキーの補題：体になる有限生成代数は有限次拡大である。</li>
                    <li>代数閉体上の多項式環の極大イデアルは、点のイデアル <InlineMath math="\mathfrak{m}_a" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
