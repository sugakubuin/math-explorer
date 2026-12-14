import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function GroupLawAnalytic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\mathbb{C}/\Lambda" /> は加法群です。同型 <InlineMath math="\Phi" /> で移すと、楕円曲線の点にも加法が定まります。この加法が、直線を使った幾何学的な作図と一致することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円周の点は、角度の足し算によって群になります。楕円曲線の点にも同様の足し算があり、しかも図形の操作で表せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弦と接線による加法</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (楕円曲線の群法則)">
                <p>楕円曲線 <InlineMath math="E" /> の点に、無限遠点 <InlineMath math="O" /> を単位元とし、「直線と <InlineMath math="E" /> の3交点 <InlineMath math="P, Q, R" />（重複度を込める）に対して <InlineMath math="P + Q + R = O" />」となる加法を定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (逆元)">
                <p>点 <InlineMath math="P = (x, y)" /> を通る垂直な直線は、<InlineMath math="(x, -y)" /> と <InlineMath math="O" /> で曲線と交わる。よって <InlineMath math="-P = (x, -y)" /> である。したがって <InlineMath math="P + Q" /> は、直線 <InlineMath math="PQ" /> の第3の交点 <InlineMath math="R" /> を <InlineMath math="x" /> 軸に関して折り返した点である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>楕円曲線の群法則。一般の場合を示した。</>}>
                <Fig5_3_1 />
            </Figure>
            <p className="leading-relaxed">この定義が群になること、とくに結合法則は、図からは明らかではありません。解析的な対応を使うと、一度に解決します。</p>

            <p className="leading-relaxed">直線と曲線の交点の条件を、対応する複素数の言葉で言い換えます。言い換えができれば、群の性質は複素数の足し算から自動的に従います。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (共線条件)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> の点 <InlineMath math="z_1, z_2, z_3" /> に対し、<InlineMath math="\Phi(z_1), \Phi(z_2), \Phi(z_3)" /> が1直線と <InlineMath math="E_\Lambda" /> の交点の全体であることは、次の条件と同値である。</p>
                <BlockMath math="z_1 + z_2 + z_3 \equiv 0 \pmod{\Lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="y = mx + b" /> との交点は、<InlineMath math="f = \wp' - m\wp - b" /> の零点に対応する。<InlineMath math="f" /> は位数 <InlineMath math="3" /> で極は <InlineMath math="0" /> の3位なので、零点は3個あり、Theorem 2.4-4 より和は <InlineMath math="0" /> である。垂直な直線 <InlineMath math="x = c" /> では、<InlineMath math="\wp - c" /> の零点 <InlineMath math="\pm z" /> と、第3の点 <InlineMath math="0" /> になる。無限遠直線との交点は <InlineMath math="O" /> の3重である。よって交点は常に和の条件を満たす。逆に和が <InlineMath math="0" /> なら、<InlineMath math="\Phi(z_1), \Phi(z_2)" /> を通る直線の第3の交点は <InlineMath math="-z_1 - z_2 \equiv z_3" /> に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この条件から、群の構造がただちに従います。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (群の同型)">
                <p>Definition 5.3-1 の加法は群をなし、<InlineMath math="\Phi : \mathbb{C}/\Lambda \to E_\Lambda" /> は群の同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-1 と Example 5.3-1 より <InlineMath math="\Phi(z_1) + \Phi(z_2) = \Phi(z_1 + z_2)" /> である。<InlineMath math="\Phi" /> は全単射なので、<InlineMath math="\mathbb{C}/\Lambda" /> の群の性質がすべて移る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Theorem 5.2-2 より、これはすべての楕円曲線に適用できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\wp" /> の加法公式</h2>
            <p className="leading-relaxed">交点の座標を計算すると、<InlineMath math="\wp" /> の加法定理が得られます。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.3-2 (<InlineMath math="\wp" /> の加法公式)</span>}>
                <p><InlineMath math="u, v, u \pm v \notin \Lambda" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \wp(u + v) &= -\wp(u) - \wp(v) \\ &\quad + \frac14\left(\frac{\wp'(u) - \wp'(v)}{\wp(u) - \wp(v)}\right)^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi(u), \Phi(v)" /> を通る直線の傾き <InlineMath math="m" /> は、右辺の括弧の中である。直線を曲線の式に代入すると</p>
                <BlockMath math="4x^3 - m^2x^2 + \cdots = 0" />
                <p>となり、3根の和は <InlineMath math="m^2/4" /> である。根は <InlineMath math="\wp(u), \wp(v)" /> と <InlineMath math="\wp(-u-v) = \wp(u+v)" /> だから、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法公式は、2点の座標から和の座標を求める具体的な手続きを与えます。2点が一致する場合は、直線を接線に取り替えます。</p>

            <p className="leading-relaxed"><InlineMath math="v \to u" /> の極限は、接線の場合にあたります。</p>

            <ContentBox type="corollary" title="Corollary 5.3-2 (2倍公式)">
                <p><InlineMath math="2u \notin \Lambda" /> のとき、次が成り立つ。</p>
                <BlockMath math="\wp(2u) = -2\wp(u) + \frac14\left(\frac{\wp''(u)}{\wp'(u)}\right)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-2 で <InlineMath math="v \to u" /> とすると、傾きは <InlineMath math="\wp''(u)/\wp'(u)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">係数が <InlineMath math="g_2, g_3" /> の有理式であることに注意してください。加法は代数的な演算です。</p>

            <ContentBox type="example" title="Example 5.3-2 (点の加法の計算)">
                <p><InlineMath math="y^2 = 4x^3 - 4x" /> の3点 <InlineMath math="(0,0), (1,0), (-1,0)" /> は直線 <InlineMath math="y = 0" /> 上にある。よって <InlineMath math="(0,0) + (1,0) = -(-1,0) = (-1,0)" /> である。また垂直な接線より <InlineMath math="2(0,0) = O" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">具体的な点で計算すると、直線の作図と代数の計算が一致することを確かめられます。公式を使う前に、2点が一致するか、互いに逆元かを必ず確認してください。</p>
            <p className="leading-relaxed">逆元は、<InlineMath math="y" /> 座標の符号を反転するだけで求まります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="アーベルの定理との関係">
                <p><InlineMath math="\Phi" /> の逆写像は積分 <InlineMath math="\displaystyle u(P) = \int_O^Pdx/y" /> です。したがって <InlineMath math="\Phi" /> が群の同型であるという主張は、第1章のアーベルの加法定理（Theorem 1.5-2）と同じ内容です。積分の関係式が、曲線上の点の演算として理解できました。</p>
            </ContentBox>
            <p className="leading-relaxed">超越関数を使って証明した事実が、座標の四則演算だけで実行できる操作になりました。係数の体の中で点の計算が閉じるため、整数論で重要な役割を果たします。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直線との3交点の和を <InlineMath math="O" /> とする加法を定める（Definition 5.3-1）。</li>
                    <li>共線条件は <InlineMath math="z_1 + z_2 + z_3 \equiv 0" /> に対応し、<InlineMath math="\Phi" /> は群の同型である（Theorem 5.3-1、Corollary 5.3-1）。</li>
                    <li><InlineMath math="\wp(u+v)" /> は <InlineMath math="\wp, \wp'" /> の有理式で表せる（Theorem 5.3-2、Corollary 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
