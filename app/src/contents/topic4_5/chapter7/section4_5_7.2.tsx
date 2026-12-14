import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaximalMonotonicity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">単調作用素のグラフに点を付け加えても単調性が保たれるなら、情報が欠けていることになります。これ以上付け加えられない作用素が、方程式の解の存在を扱う正しい対象です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単調な作用素のグラフは、点を取り除いても単調なままです。そのため、単調性だけを仮定すると、解が存在するはずの点が抜け落ちていることがありえます。抜けのないものを選ぶ必要があります。</p>
            <p className="leading-relaxed">これが極大性の考え方です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極大単調性</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (極大単調作用素)">
                <p>単調作用素 <InlineMath math="T" /> のグラフが、他の単調作用素のグラフに真に含まれないとき、<InlineMath math="T" /> を<b>極大単調（maximal monotone）</b>という。すなわち、すべての <InlineMath math="(y,v) \in \mathrm{gra}\,T" /> で <InlineMath math="\langle u - v, x - y\rangle \ge 0" /> ならば <InlineMath math="(x,u) \in \mathrm{gra}\,T" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (跳びを埋める)">
                <p><InlineMath math="x < 0" /> で <InlineMath math="-1" />、<InlineMath math="x > 0" /> で <InlineMath math="1" />、<InlineMath math="x = 0" /> で <InlineMath math="0" /> という関数は単調だが、極大でない。<InlineMath math="(0, 1/2)" /> を付け加えても単調だからである。<InlineMath math="x = 0" /> の値を区間 <InlineMath math="[-1,1]" /> 全体にした <InlineMath math="\partial|\cdot|" /> は極大単調である。</p>
            </ContentBox>
            <p className="leading-relaxed">極大性から、よい位相的性質が従います。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (極大単調作用素の性質)">
                <p><InlineMath math="T" /> を極大単調とする。</p>
                <p>(1) 各 <InlineMath math="Tx" /> は閉凸集合である。</p>
                <p>(2) <InlineMath math="\mathrm{gra}\,T" /> は閉集合である。</p>
                <p>(3) <InlineMath math="T^{-1}" /> と、正の定数倍 <InlineMath math="\gamma T" /> も極大単調である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) 極大性より <InlineMath math="\mathrm{gra}\,T" /> は、<InlineMath math="(y,v) \in \mathrm{gra}\,T" /> にわたる条件 <InlineMath math="\langle u - v, x - y\rangle \ge 0" /> の共通部分である。各条件は <InlineMath math="(x,u)" /> の閉集合を定め、<InlineMath math="x" /> を固定すると <InlineMath math="u" /> の閉半空間（または全空間）である。</p>
                <p>(3) 単調性の不等式と極大性の条件は、2成分の入れ替えや正の定数倍で保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">連続な1価の単調写像は、それだけで極大です。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (連続な単調写像)">
                <p><InlineMath math="F : \mathbb{R}^n \to \mathbb{R}^n" /> が連続で単調ならば、極大単調である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x,u)" /> がすべての <InlineMath math="y" /> で <InlineMath math="\langle u - F(y), x - y\rangle \ge 0" /> を満たすとする。<InlineMath math="y = x - td" />（<InlineMath math="t > 0" />）とおいて <InlineMath math="t" /> で割ると <InlineMath math="\langle u - F(x - td), d\rangle \ge 0" /> である。<InlineMath math="t \to 0" /> とすると <InlineMath math="\langle u - F(x), d\rangle \ge 0" /> で、<InlineMath math="d" /> は任意なので <InlineMath math="u = F(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">連続な単調写像が極大であることは、直線に沿った極限をとる議論で示されます。この方法は、変分不等式の理論でもよく現れます。連続性が、抜けた点がないことを保証するのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">劣微分の極大単調性</h2>
            <p className="leading-relaxed">閉真凸関数の劣微分は極大単調です。証明には、2次の項を加えた最小化問題を使います。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (劣微分の極大単調性)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> ならば、<InlineMath math="\partial f" /> は極大単調である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x,u)" /> が <InlineMath math="\mathrm{gra}\,\partial f" /> のすべての点と単調性の不等式を満たすとする。<InlineMath math="f(z) + \|z - x - u\|^2/2" /> は閉真で強凸なので、Theorem 3.6-1 より最小点 <InlineMath math="z" /> をもつ。Theorem 4.5-1 と Theorem 4.3-1 より</p>
                <BlockMath math="v = x + u - z \in \partial f(z)" />
                <p>である。仮定より <InlineMath math="\langle u - v, x - z\rangle \ge 0" /> で、<InlineMath math="u - v = z - x" /> なので <InlineMath math="-\|x - z\|^2 \ge 0" /> となる。よって <InlineMath math="z = x" />、<InlineMath math="v = u" /> であり、<InlineMath math="u \in \partial f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">劣微分が極大単調であることは、凸最適化を単調作用素の理論に組み込むための要です。最小化問題の解の存在やアルゴリズムの収束が、一般論から従うようになります。</p>

            <p className="leading-relaxed">定理の典型例は、指示関数の場合です。</p>

            <ContentBox type="example" title="Example 7.2-2 (法線錐)">
                <p>空でない閉凸集合 <InlineMath math="C" /> に対し、<InlineMath math="N_C = \partial\delta_C" /> は極大単調である。上の証明の点 <InlineMath math="z" /> は、射影 <InlineMath math="P_C(x + u)" /> にあたる。</p>
            </ContentBox>
            <p className="leading-relaxed">すべての極大単調作用素が劣微分になるわけではありません。<InlineMath math="90" /> 度回転は Proposition 7.2-2 より極大単調ですが、劣微分ではありません。劣微分は、巡回単調性と呼ばれるより強い性質で特徴づけられます。</p>

            <ContentBox type="remark" title="閉性を外すと">
                <p><InlineMath math="f" /> が下半連続でないと、<InlineMath math="\partial f" /> は極大でなくなることがあります。区間 <InlineMath math="(-1,1)" /> で <InlineMath math="0" />、端点で <InlineMath math="1" /> の関数では、端点の劣微分が空になります。指示関数 <InlineMath math="\delta_{[-1,1]}" /> の劣微分は、これを真に含む単調作用素です。</p>
            </ContentBox>
            <p className="leading-relaxed">本節では、極大性という性質と、その代表例を確認しました。次節では、極大性を方程式の可解性という扱いやすい条件に言い換えます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極大単調作用素は、グラフをそれ以上広げられない単調作用素である（Definition 7.2-1）。</li>
                    <li>値は閉凸集合で、グラフは閉である（Proposition 7.2-1）。</li>
                    <li>連続な単調写像と、閉真凸関数の劣微分は極大単調である（Proposition 7.2-2、Theorem 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
