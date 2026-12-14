import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function MonotoneOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1変数の凸関数の導関数は単調非減少でした。多変数や尖った関数でも、勾配や劣微分は同じような単調性をもちます。この性質だけを取り出すと、最適化と方程式をまとめて扱えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最適化の解は、劣微分が <InlineMath math="0" /> を含む点でした。そこで、劣微分を一般化した対応を考え、その零点を探すという形で問題をとらえ直します。この見方には、最適化以外の問題も含まれます。</p>
            <p className="leading-relaxed">たとえば、法線錐と写像の和の零点を探す変分不等式がその例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">集合値写像と単調性</h2>
            <p className="leading-relaxed">劣微分のように、値が集合である対応を考えます。<InlineMath math="T : \mathbb{R}^n \rightrightarrows \mathbb{R}^n" /> は、各 <InlineMath math="x" /> に部分集合 <InlineMath math="Tx" /> を対応させるものです。これを<b>集合値写像（set-valued mapping）</b>、または作用素といいます。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (グラフ・定義域・逆)">
                <p><InlineMath math="T" /> のグラフを <InlineMath math="\mathrm{gra}\,T = \{(x,u) \mid u \in Tx\}" />、定義域を <InlineMath math="\mathrm{dom}\,T = \{x \mid Tx \ne \emptyset\}" />、値域を <InlineMath math="\displaystyle \mathrm{ran}\,T = \bigcup_x Tx" /> と定める。逆 <InlineMath math="T^{-1}" /> は、グラフの2成分を入れ替えて定まる作用素である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (符号の作用素)">
                <p><InlineMath math="T = \partial|\cdot|" /> は、<InlineMath math="x < 0" /> で <InlineMath math="\{-1\}" />、<InlineMath math="0" /> で <InlineMath math="[-1,1]" />、<InlineMath math="x > 0" /> で <InlineMath math="\{1\}" /> である。逆 <InlineMath math="T^{-1}" /> は、<InlineMath math="[-1,1]" /> を定義域とし、<InlineMath math="N_{[-1,1]}" /> に一致する。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>符号の作用素のグラフ。</>}>
                <Fig7_1_1 />
            </Figure>
            <p className="leading-relaxed">このような対応で、入力と出力が同じ向きに動くことを表す条件を定めます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (単調作用素)">
                <p>すべての <InlineMath math="(x,u), (y,v) \in \mathrm{gra}\,T" /> で</p>
                <BlockMath math="\langle u - v, x - y\rangle \ge 0" />
                <p>が成り立つとき、<InlineMath math="T" /> を<b>単調（monotone）</b>という。<InlineMath math="x \ne y" /> でつねに真の不等号ならば<b>狭義単調</b>、右辺を <InlineMath math="\mu\|x - y\|^2" />（<InlineMath math="\mu > 0" />）に置き換えた不等式が成り立つならば <InlineMath math="\mu" />-<b>強単調（strongly monotone）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (線形作用素と回転)">
                <p><InlineMath math="Tx = Mx" /> では、条件は <InlineMath math="\langle Md, d\rangle \ge 0" />、すなわち対称部分 <InlineMath math="(M + M^\top)/2" /> が半正定値であることである。<InlineMath math="90" /> 度の回転は <InlineMath math="\langle Md, d\rangle = 0" /> なので単調だが、狭義単調でなく、どの凸関数の勾配でもない（行列が対称でない）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単調性の定義は、2点の差と値の差の内積が非負であるという1本の不等式です。1次元ではグラフが右下がりの部分をもたないことを意味します。多次元では、向きがおおむね一致することを表します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数から生まれる単調作用素</h2>

            <ContentBox type="proposition" title="Proposition 7.1-1 (劣微分の単調性)">
                <p>真凸関数 <InlineMath math="f" /> の劣微分 <InlineMath math="\partial f" /> は単調である。<InlineMath math="f" /> が <InlineMath math="\mu" />-強凸ならば、<InlineMath math="\partial f" /> は <InlineMath math="\mu" />-強単調である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in \partial f(x)" />、<InlineMath math="v \in \partial f(y)" /> とする。<InlineMath math="f(y) \ge f(x) + \langle u, y - x\rangle" /> と <InlineMath math="f(x) \ge f(y) + \langle v, x - y\rangle" /> を足すと単調性を得る。強凸の場合は、<InlineMath math="x_t = x + t(y - x)" /> とすると、強凸性と劣勾配不等式 <InlineMath math="f(x_t) \ge f(x) + t\langle u, y - x\rangle" /> から、<InlineMath math="t" /> で割って <InlineMath math="t \to 0" /> として</p>
                <BlockMath math="f(y) \ge f(x) + \langle u, y - x\rangle + \frac{\mu}{2}\|x - y\|^2" />
                <p>を得る。<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替えた式と足し合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">劣微分の単調性は、2つの劣勾配の不等式を加えるだけで証明できます。強凸の場合には、差の2乗の項が残るので、より強い不等式が得られます。この強い形が、収束の速さの評価に使われます。</p>

            <p className="leading-relaxed">滑らかな写像の単調性は、ヤコビ行列で判定できます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (ヤコビ行列による判定)">
                <p><InlineMath math="F : \mathbb{R}^n \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級とする。<InlineMath math="F" /> が単調であることは、すべての <InlineMath math="x" /> で <InlineMath math="DF(x) + DF(x)^\top" /> が半正定値であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単調ならば <InlineMath math="\langle F(x + td) - F(x), td\rangle \ge 0" /> で、<InlineMath math="t^2" /> で割り <InlineMath math="t \to 0" /> とすると <InlineMath math="\langle DF(x)d, d\rangle \ge 0" /> である。逆は</p>
                <BlockMath math="\begin{aligned} &\langle F(y) - F(x), y - x\rangle \\ &\quad = \int_0^1\langle DF(x_t)d, d\rangle\,dt \ge 0 \end{aligned}" />
                <p>（<InlineMath math="d = y - x" />、<InlineMath math="x_t = x + td" />）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="経済学とネットワーク">
                <p>単調性は、価格が上がると供給が増える、電圧を上げると電流が増える、といった「逆らわない応答」を表します。交通流や電気回路の平衡状態は、単調作用素の零点として定式化できます。</p>
            </ContentBox>
            <p className="leading-relaxed">単調性は、凸性から生まれる性質を、より広い対象に取り出したものです。次節では、単調な対応のうち、解の存在を保証できるものを特定します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単調性は <InlineMath math="\langle u - v, x - y\rangle \ge 0" /> という条件である（Definition 7.1-2）。</li>
                    <li>凸関数の劣微分は単調である（Proposition 7.1-1）。</li>
                    <li>滑らかな写像では、ヤコビ行列の対称部分の半正定値性と同値である（Proposition 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
