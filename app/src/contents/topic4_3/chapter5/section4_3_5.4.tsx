import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IsomorphismClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまでの結果をまとめると、楕円曲線の同型類を完全に分類できます。分類を与えるのは <InlineMath math="j" /> 不変量、1つの複素数です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">前節までに、トーラスと曲線の対応ができました。そこで、どのようなものが同じとみなせるかを整理し、全体を一望できる形にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">同型の条件</h2>

            <ContentBox type="theorem" title="Theorem 5.4-1 (同型類の対応)">
                <p>格子 <InlineMath math="\Lambda_1, \Lambda_2" /> に対し、次の3条件は同値である。</p>
                <p>(1) <InlineMath math="\mathbb{C}/\Lambda_1" /> と <InlineMath math="\mathbb{C}/\Lambda_2" /> は双正則である。</p>
                <p>(2) <InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> となる <InlineMath math="\alpha \ne 0" /> がある。</p>
                <p>(3) <InlineMath math="j(\Lambda_1) = j(\Lambda_2)" /> である。</p>
                <p>このとき曲線の同型は <InlineMath math="(x, y) \mapsto (\alpha^{-2}x, \alpha^{-3}y)" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) の同値は Corollary 2.2-1、(2) と (3) の同値は Theorem 3.5-1 である。<InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> なら、同次性 <InlineMath math="\wp(\alpha z; \Lambda_2) = \alpha^{-2}\wp(z; \Lambda_1)" /> と、その微分から座標の変換式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同型であるかどうかは、1つの数の比較で判定できます。次に、その数の取りうる値を調べます。</p>

            <p className="leading-relaxed">残る問題は、どんな値が <InlineMath math="j" /> になりうるかです。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.4-2 (<InlineMath math="j" /> の全射性)</span>}>
                <p>任意の <InlineMath math="j_0 \in \mathbb{C}" /> に対し、<InlineMath math="j" /> 不変量が <InlineMath math="j_0" /> の楕円曲線が存在する。したがって、楕円曲線の同型類は <InlineMath math="j" /> により <InlineMath math="\mathbb{C}" /> と1対1に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j_0 = 0" /> なら <InlineMath math="(g_2, g_3) = (0, 1)" />、<InlineMath math="j_0 = 1728" /> なら <InlineMath math="(1, 0)" /> とする。それ以外では</p>
                <BlockMath math="g_2 = g_3 = \frac{27\,j_0}{j_0 - 1728}" />
                <p>とする。このとき <InlineMath math="\Delta \ne 0" /> で、<InlineMath math="j = 1728g/(g - 27) = j_0" /> となる（<InlineMath math="g" /> は共通の値）。Theorem 5.2-2 により対応する格子がある。単射性は Theorem 5.4-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な値で、構成の式を確かめます。</p>

            <ContentBox type="example" title={<span>Example 5.4-1 (<InlineMath math="j = 8000" />)</span>}>
                <p><InlineMath math="j_0 = 8000" /> では <InlineMath math="g_2 = g_3 = 27\cdot 8000/6272" /> である。分数の形は大きいが、座標変換で整数係数の簡単な式にできる。この値は8.4節の虚数乗法に現れる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分類には、格子の比 <InlineMath math="\tau" /> を使う方法もあります。上半平面の点がトーラスを表しますが、異なる点が同じトーラスを表すことがあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">上半平面による記述</h2>
            <p className="leading-relaxed">格子は相似により <InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" />（<InlineMath math="\mathrm{Im}\,\tau > 0" />）の形にできます。上半平面を <InlineMath math="\mathbb{H}" /> と書き、この格子を <InlineMath math="\Lambda_\tau" /> と書きます。</p>

            <ContentBox type="proposition" title={<span>Proposition 5.4-1 (<InlineMath math="\tau" /> の同値)</span>}>
                <p><InlineMath math="\mathbb{C}/\Lambda_\tau" /> と <InlineMath math="\mathbb{C}/\Lambda_{\tau'}" /> が双正則であることは、<InlineMath math="ad - bc = 1" /> の整数 <InlineMath math="a, b, c, d" /> を用いて次のように書けることと同値である。</p>
                <BlockMath math="\tau' = \frac{a\tau + b}{c\tau + d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda_{\tau'} = \alpha\Lambda_\tau" /> は、<InlineMath math="(\alpha\tau, \alpha)" /> と <InlineMath math="(\tau', 1)" /> が同じ格子の規格化された基底であることを意味する。Proposition 2.1-1 より行列式 <InlineMath math="1" /> の整数行列で移り合う。比をとると <InlineMath math="\alpha" /> が消えて上の式になる。逆も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分類の空間は、<InlineMath math="\mathbb{H}" /> を <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> の作用で割った空間です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己同型</h2>
            <p className="leading-relaxed">一般の楕円曲線の対称性は、符号を変える操作だけです。正方格子や六角格子のように形が特別な場合には、回転の対称性が加わります。</p>

            <p className="leading-relaxed">特別な <InlineMath math="j" /> の値では、曲線は余分な対称性をもちます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (自己同型群)">
                <p><InlineMath math="O" /> を保つ <InlineMath math="\mathbb{C}/\Lambda" /> の自己同型の群は、<InlineMath math="j \ne 0, 1728" /> なら位数 <InlineMath math="2" />、<InlineMath math="j = 1728" /> なら位数 <InlineMath math="4" />、<InlineMath math="j = 0" /> なら位数 <InlineMath math="6" /> の巡回群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自己同型は <InlineMath math="\alpha\Lambda = \Lambda" /> となる <InlineMath math="z \mapsto \alpha z" /> である。面積の比較から <InlineMath math="|\alpha| = 1" /> である。基底に関する整数行列の固有値が <InlineMath math="\alpha, \overline{\alpha}" /> なので、<InlineMath math="\alpha + \overline{\alpha}" /> は整数で絶対値 <InlineMath math="2" /> 以下である。よって <InlineMath math="\alpha" /> は1の <InlineMath math="2, 3, 4, 6" /> 乗根または <InlineMath math="1" /> である。<InlineMath math="\alpha = \pm i" /> が可能なのは正方格子の相似、1の3乗根や6乗根が可能なのは六角格子の相似のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">余分な自己同型は、曲線の座標でも簡単に書けます。</p>

            <ContentBox type="example" title="Example 5.4-2 (曲線の上の作用)">
                <p><InlineMath math="j = 1728" /> の曲線 <InlineMath math="y^2 = 4x^3 - 4x" /> は、<InlineMath math="(x, y) \mapsto (-x, iy)" /> という位数 <InlineMath math="4" /> の自己同型をもつ。<InlineMath math="j = 0" /> の曲線 <InlineMath math="y^2 = 4x^3 - 1" /> は <InlineMath math="(x, y) \mapsto (\rho x, -y)" /> という位数 <InlineMath math="6" /> の自己同型をもつ。</p>
            </ContentBox>
            <p className="leading-relaxed">分類の道具として、不変量 <InlineMath math="j" /> と、上半平面の点 <InlineMath math="\tau" /> の2つが得られました。前者は係数から四則演算で計算でき、後者は格子の形を直接表します。2つを結ぶ関数 <InlineMath math="j(\tau)" /> は、8.2節で詳しく調べます。自己同型の有無も、この値から読み取れます。</p>
            <p className="leading-relaxed">同じ曲線を別の方程式で表しても、この値は変わりません。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="モジュライ空間">
                <p>同型類の全体を、それ自体の幾何学的な空間とみたものをモジュライ空間といいます。楕円曲線のモジュライ空間は、<InlineMath math="j" /> を座標とする直線です。ただし <InlineMath math="j = 0, 1728" /> では自己同型が増えるため、曲線の族を扱うときには注意が必要になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>トーラスの同型、格子の相似、<InlineMath math="j" /> の一致は同値である（Theorem 5.4-1）。</li>
                    <li>すべての複素数が <InlineMath math="j" /> の値になる（Theorem 5.4-2）。</li>
                    <li><InlineMath math="\tau" /> は <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> の作用を除いて定まる（Proposition 5.4-1）。</li>
                    <li><InlineMath math="j = 0, 1728" /> の曲線は余分な自己同型をもつ（Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
