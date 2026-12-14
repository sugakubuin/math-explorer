import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_6_1 } from '../figures/Figures';

export default function ConformalMappingApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">具体的な領域を円板や上半平面に写すには、基本的な写像を組み合わせます。本節では典型的な部品を整理し、境界値問題と流れの問題に応用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一般の領域について写像の存在は保証されましたが、応用で必要なのは具体的な式です。よく現れる形については、簡単な関数の組み合わせで書けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本写像の組み合わせ</h2>
            <p className="leading-relaxed">部品は、メビウス変換、べき関数、指数関数とその逆、ジューコフスキー変換です。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (帯状領域と扇形)">
                <p>次の写像は双正則である。</p>
                <p>(1) 帯 <InlineMath math="\{0 < \mathrm{Im}\,z < \pi\}" /> から <InlineMath math="\mathbb{H}" /> への写像</p>
                <BlockMath math="f(z) = e^z" />
                <p>(2) 扇形 <InlineMath math="\{0 < \arg z < \pi/\beta\}" />（<InlineMath math="\beta \ge 1/2" />）から <InlineMath math="\mathbb{H}" /> への写像</p>
                <BlockMath math="g(z) = z^\beta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="z = x + iy" /> に対し <InlineMath math="e^z = e^x e^{iy}" /> で、<InlineMath math="x" /> が実数全体、<InlineMath math="y \in (0, \pi)" /> を動くと、絶対値は <InlineMath math="(0,\infty)" />、偏角は <InlineMath math="(0,\pi)" /> を1回ずつ動く。</p>
                <p>(2) <InlineMath math="z = re^{i\theta}" /> に対し <InlineMath math="z^\beta = r^\beta e^{i\beta\theta}" /> で、<InlineMath math="\beta\theta" /> は <InlineMath math="(0,\pi)" /> を動く。全単射な正則写像は双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの円弧で囲まれた領域は、交点の一方を <InlineMath math="\infty" /> に送ると扇形になります。</p>

            <ContentBox type="example" title="Example 4.6-1 (上半円板)">
                <p><InlineMath math="U = \{|z| < 1, \mathrm{Im}\,z > 0\}" /> を考える。<InlineMath math="w = (1+z)/(1-z)" /> は <InlineMath math="-1, 1" /> を <InlineMath math="0, \infty" /> に写し、<InlineMath math="U" /> を第1象限に写す。したがって</p>
                <BlockMath math="f(z) = \left(\frac{1+z}{1-z}\right)^2" />
                <p>は <InlineMath math="U" /> から <InlineMath math="\mathbb{H}" /> への双正則写像である。</p>
            </ContentBox>

            <Figure label="Figure 4.6-1" caption={<>上半円板から上半平面への写像。</>}>
                <Fig4_6_1 />
            </Figure>
            <p className="leading-relaxed">切れ目のある領域には、平方して移動し、平方根をとる手法が使えます。</p>

            <ContentBox type="example" title="Example 4.6-2 (切れ目のある上半平面)">
                <p><InlineMath math="\mathbb{H}" /> から線分 <InlineMath math="\{iy : 0 < y \le 1\}" /> を除いた領域を考える。<InlineMath math="z^2" /> は、これを半直線 <InlineMath math="[-1, \infty)" /> を除いた平面に写す。<InlineMath math="1" /> を加えて <InlineMath math="[0,\infty)" /> を除いた平面にし、<InlineMath math="\mathbb{H}" /> に値をもつ平方根をとると</p>
                <BlockMath math="f(z) = \sqrt{z^2 + 1}" />
                <p>が <InlineMath math="\mathbb{H}" /> への双正則写像となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">領域を写せるようになったので、その使い道を見ます。調和関数は座標変換で調和なままなので、簡単な領域で解いて引き戻すという方針が有効です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレ問題への応用</h2>
            <p className="leading-relaxed">Theorem 4.1-3 により、境界値が区分的に定数の問題は、上半平面の偏角で解けます。</p>

            <ContentBox type="proposition" title="Proposition 4.6-2 (上半平面の区分定数境界値)">
                <p><InlineMath math="x_1 < x_2 < \cdots < x_n" /> と実数 <InlineMath math="c_0, \ldots, c_n" /> に対し、<InlineMath math="x_0 = -\infty" />、<InlineMath math="x_{n+1} = \infty" /> とする。次の関数は <InlineMath math="\mathbb{H}" /> で調和で、区間 <InlineMath math="(x_k, x_{k+1})" /> で境界値 <InlineMath math="c_k" /> をとる。</p>
                <BlockMath math="u(z) = c_n + \sum_{k=1}^n \frac{c_{k-1} - c_k}{\pi}\arg(z - x_k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{H}" /> で <InlineMath math="\arg(z - x_k) = \mathrm{Im}\,\mathrm{Log}(z - x_k) \in (0,\pi)" /> は調和である。実軸上の <InlineMath math="t \in (x_j, x_{j+1})" /> に近づくと、<InlineMath math="k \le j" /> では偏角は <InlineMath math="0" />、<InlineMath math="k > j" /> では <InlineMath math="\pi" /> に近づく。よって極限は</p>
                <BlockMath math="c_n + \sum_{k=j+1}^n (c_{k-1} - c_k) = c_j" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">帯状領域の温度分布も、写像で移して求められます。</p>

            <ContentBox type="example" title="Example 4.6-3 (帯の定常温度)">
                <p>帯 <InlineMath math="\{0 < \mathrm{Im}\,z < \pi\}" /> で、下の辺の <InlineMath math="x < 0" /> の部分を温度 <InlineMath math="1" />、それ以外の境界を <InlineMath math="0" /> とする。<InlineMath math="e^z" /> で移すと、実軸の区間 <InlineMath math="(0,1)" /> が <InlineMath math="1" />、その他が <InlineMath math="0" /> となる。Proposition 4.6-2 より</p>
                <BlockMath math="u(z) = \frac{\arg(e^z - 1) - \arg(e^z)}{\pi}" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">温度分布と同じ数学は、流体の運動にも現れます。速度ポテンシャルが調和関数になるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">流れの問題への応用</h2>
            <p className="leading-relaxed">非圧縮で渦なしの平面流は、正則な<b>複素速度ポテンシャル</b> <InlineMath math="\Omega" /> で表されます。実部の勾配が速度で、虚部が一定の曲線が流線です。</p>

            <ContentBox type="proposition" title="Proposition 4.6-3 (円柱のまわりの流れ)">
                <p><InlineMath math="U > 0" /> とする。次の関数は <InlineMath math="|z| > 1" /> の正則関数で、単位円周が流線であり、無限遠で速度 <InlineMath math="U" /> の一様流になる。</p>
                <BlockMath math="\Omega(z) = U\left(z + \frac1z\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = e^{i\theta}" /> では <InlineMath math="\Omega = 2U\cos\theta" /> は実数なので <InlineMath math="\mathrm{Im}\,\Omega = 0" /> が一定である。また <InlineMath math="\Omega'(z) = U(1 - 1/z^2)" /> は <InlineMath math="|z| \to \infty" /> で <InlineMath math="U" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">写像 <InlineMath math="J(z) = z + 1/z" /> はジューコフスキー変換で、円の外部を線分の外部に写します。線分に沿う一様流を引き戻したものが、上のポテンシャルです。</p>

            <ContentBox type="example" title="Example 4.6-4 (翼型)">
                <p>中心を原点から少しずらし、点 <InlineMath math="1" /> を通る円を <InlineMath math="J" /> で写すと、後端がとがった翼の断面に似た曲線になる。円のまわりの流れ（循環を加えたもの）を <InlineMath math="J" /> で移すことで、翼のまわりの流れと揚力が計算できる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="数値的な等角写像">
                <p>一般の多角形では、シュワルツ＝クリストッフェルの公式の点 <InlineMath math="x_k" /> を辺の長さから決める問題が残ります。これは非線形方程式で、通常は数値的に解きます。現在では専用のソフトウェアがあり、格子生成や電磁場の解析に使われています。</p>
            </ContentBox>
            <p className="leading-relaxed">等角写像は、解けない形の領域の問題を、解ける形の問題に移し替える道具です。写像の構成と解の引き戻しという2段階の考え方を覚えておきましょう。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>帯や扇形は指数関数とべき関数で上半平面に写る（Proposition 4.6-1）。</li>
                    <li>区分定数の境界値をもつ調和関数は偏角の和で書ける（Proposition 4.6-2）。</li>
                    <li>ジューコフスキー型のポテンシャルは円柱のまわりの流れを表す（Proposition 4.6-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
