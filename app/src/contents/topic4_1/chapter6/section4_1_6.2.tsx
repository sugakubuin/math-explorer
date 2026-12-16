import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_2 } from '../figures/Figures';

export default function CauchySchwarzAndParallelogram() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積空間の基本不等式がコーシー＝シュワルツの不等式です。これにより内積はノルムを定め、内積空間はノルム空間になります。では、どんなノルムが内積から来るのでしょうか。その答えが平行四辺形法則です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー＝シュワルツの不等式</h2>
            <p className="leading-relaxed">2つのベクトルの内積は、長さの積を超えません。「角度の余弦は絶対値が1以下」ということの一般化です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (コーシー＝シュワルツの不等式)">
                <p>内積空間の任意の <InlineMath math="x, y" /> に対して</p>
                <BlockMath math="|\langle x, y\rangle| \le \|x\|\,\|y\|" />
                <p>が成り立つ。等号は <InlineMath math="x, y" /> が1次従属のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = 0" /> なら両辺は <InlineMath math="0" /> である。<InlineMath math="y \ne 0" /> とし、<InlineMath math="\lambda = \langle x, y\rangle / \|y\|^2" /> とおく。<InlineMath math="z = x - \lambda y" /> は <InlineMath math="\langle z, y\rangle = 0" /> を満たすので、ピタゴラスの定理（Corollary 6.1-1）より</p>
                <BlockMath math="\|x\|^2 = \|z\|^2 + |\lambda|^2 \|y\|^2" />
                <p>である。したがって <InlineMath math="\|x\|^2 \ge |\lambda|^2\|y\|^2 = |\langle x,y\rangle|^2/\|y\|^2" /> となる。等号は <InlineMath math="z = 0" />、すなわち <InlineMath math="x = \lambda y" /> のときに限る。逆に1次従属なら等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不等式から、内積がノルムを定め、しかも連続であることが従います。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (内積が定めるノルムと連続性)">
                <p><InlineMath math="\|x\| = \sqrt{\langle x,x\rangle}" /> はノルムである。また内積は連続で、<InlineMath math="x_n \to x" />、<InlineMath math="y_n \to y" /> ならば</p>
                <BlockMath math="\langle x_n, y_n\rangle \to \langle x, y\rangle" />
                <p>となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角不等式は Proposition 6.1-1 と Theorem 6.2-1 より <InlineMath math="\|x+y\|^2 \le (\|x\| + \|y\|)^2" /> となる。他の公理は内積の公理から従う。連続性は</p>
                <BlockMath math="\begin{aligned} &|\langle x_n, y_n\rangle - \langle x, y\rangle| \\ &\quad \le \|x_n - x\|\,\|y_n\| + \|x\|\,\|y_n - y\| \end{aligned}" />
                <p>と <InlineMath math="\|y_n\|" /> の有界性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不等式の使い方を、積分の例で確かめておきます。</p>

            <ContentBox type="example" title="Example 6.2-1 (積分の不等式)">
                <p><InlineMath math="f \in L^2(0,1)" /> に対し、<InlineMath math="g = 1" /> との内積にコーシー＝シュワルツの不等式を使うと</p>
                <BlockMath math="\Bigl|\int_0^1 f\,dt\Bigr|^2 \le \int_0^1 |f|^2\,dt" />
                <p>を得る。等号は <InlineMath math="f" /> が定数のときに限る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平行四辺形法則と偏極恒等式</h2>
            <p className="leading-relaxed">平行四辺形の2本の対角線の長さの2乗の和は、4辺の長さの2乗の和に等しい。この初等幾何の事実が、内積をもつノルムの特徴になります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (平行四辺形法則と偏極恒等式)">
                <p>内積空間では次の<b>平行四辺形法則（parallelogram law）</b>が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|x+y\|^2 + \|x-y\|^2 \\ &\quad = 2\|x\|^2 + 2\|y\|^2 \end{aligned}" />
                <p>また内積はノルムから復元できる（<b>偏極恒等式（polarization identity）</b>）。実の場合は</p>
                <BlockMath math="\langle x,y\rangle = \tfrac14\bigl(\|x+y\|^2 - \|x-y\|^2\bigr)" />
                <p>であり、複素の場合は次の式になる。</p>
                <BlockMath math="\langle x,y\rangle = \tfrac14\sum_{k=0}^{3} i^k \|x + i^k y\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.1-1 を <InlineMath math="y" /> と <InlineMath math="-y" /> に適用して和をとると平行四辺形法則、差をとると <InlineMath math="\|x+y\|^2 - \|x-y\|^2 = 4\,\mathrm{Re}\,\langle x,y\rangle" /> を得る。複素の場合、<InlineMath math="y" /> を <InlineMath math="iy" /> に置き換えると <InlineMath math="\mathrm{Re}\,\langle x, iy\rangle = \mathrm{Im}\,\langle x,y\rangle" /> なので、実部と虚部を合わせて偏極恒等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>平行四辺形法則。一般の場合を示した。</>}>
                <Fig6_2_2 />
            </Figure>
            <p className="leading-relaxed">平行四辺形法則は、ノルムだけで書かれた条件なので、与えられたノルムが内積から来ないことの判定に使えます。</p>

            <ContentBox type="example" title="Example 6.2-2 (内積から来ないノルム)">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="\|\cdot\|_1" /> で <InlineMath math="x = (1,0)" />、<InlineMath math="y = (0,1)" /> とすると、左辺は <InlineMath math="4 + 4 = 8" />、右辺は <InlineMath math="2 + 2 = 4" /> である。よって <InlineMath math="\|\cdot\|_1" /> はどの内積からも得られない。同様に、<InlineMath math="p \ne 2" /> の <InlineMath math="\ell^p" />、<InlineMath math="L^p" />、<InlineMath math="C[a,b]" /> のノルムは内積から来ない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムが内積に由来する条件</h2>
            <p className="leading-relaxed">平行四辺形法則は、実は十分条件でもあります。ノルムが平行四辺形法則を満たせば、偏極恒等式の右辺を使って内積を定義できます。難しいのは、こうして定義した式が、加法やスカラー倍と両立することの確認です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (ジョルダン＝フォン・ノイマンの定理)">
                <p>ノルム空間のノルムが平行四辺形法則を満たすならば、<InlineMath math="\|x\|^2 = \langle x,x\rangle" /> となる内積がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず実の場合を示す。<InlineMath math="b(x,y) = \tfrac14(\|x+y\|^2 - \|x-y\|^2)" /> とおく。<InlineMath math="b(x,x) = \|x\|^2" />、<InlineMath math="b(x,y) = b(y,x)" />、<InlineMath math="b(-x,y) = -b(x,y)" /> である。平行四辺形法則を <InlineMath math="x_1 + y" /> と <InlineMath math="x_2" />、および <InlineMath math="x_1 - y" /> と <InlineMath math="x_2" /> に適用して差をとると</p>
                <BlockMath math="b(x_1 + x_2, y) + b(x_1 - x_2, y) = 2\,b(x_1, y)" />
                <p>を得る。<InlineMath math="x_1 = x_2" /> とすると <InlineMath math="b(2x_1, y) = 2b(x_1,y)" /> なので、<InlineMath math="u = x_1 + x_2" />、<InlineMath math="v = x_1 - x_2" /> と置けば <InlineMath math="b(u,y) + b(v,y) = b(u+v, y)" />、すなわち加法性が得られる。加法性から有理数倍の線形性が従い、<InlineMath math="b" /> はノルムの連続性により連続なので、実数倍についても線形である。</p>
                <p>複素の場合は、実ベクトル空間とみて <InlineMath math="b" /> を作り、<InlineMath math="\langle x,y\rangle = b(x,y) + i\,b(x,iy)" /> とおく。<InlineMath math="\|ix + iy\| = \|x+y\|" /> より <InlineMath math="b(ix,iy) = b(x,y)" /> であり、これから <InlineMath math="\langle ix, y\rangle = i\langle x,y\rangle" />、<InlineMath math="\langle y,x\rangle = \overline{\langle x,y\rangle}" />、<InlineMath math="\langle x,x\rangle = \|x\|^2" /> が確かめられる。一意性は偏極恒等式による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">偏極恒等式の応用を1つ挙げます。偏極恒等式は、内積をノルムだけで表す式でした。そのため、ノルムを保つ線形写像は、内積も保ちます。</p>

            <ContentBox type="example" title="Example 6.2-3 (等長写像は内積を保つ)">
                <p>内積空間の間の線形等長写像 <InlineMath math="U" /> は、偏極恒等式により <InlineMath math="\langle Ux, Uy\rangle = \langle x, y\rangle" /> を満たす。長さを保つ線形写像は、自動的に角度も保つ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="不等式の歴史">
                <p>有限和の場合はコーシーが1821年に、積分の場合はブニャコフスキーが1859年に、そしてシュワルツが1885年に示しました。そのためコーシー＝ブニャコフスキー＝シュワルツの不等式とも呼ばれます。確率論では相関係数の絶対値が <InlineMath math="1" /> 以下であること、量子力学では不確定性関係の根拠になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="|\langle x,y\rangle| \le \|x\|\,\|y\|" /> が成り立ち、内積はノルムを定めて連続である（Theorem 6.2-1、Corollary 6.2-1）。</li>
                    <li>内積のノルムは平行四辺形法則と偏極恒等式を満たす（Theorem 6.2-2）。</li>
                    <li>平行四辺形法則を満たすノルムは内積から来る（Theorem 6.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
