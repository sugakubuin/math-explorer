import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function LatticesAndPeriodParallelograms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">第1章では、楕円積分の逆関数が2つの周期をもつことを見ました。2つの周期の整数結合の全体は、平面上の格子をなします。本節では、格子とその基本領域を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数が2つの周期をもつと、周期の整数倍を足し合わせた点でも同じ値をとります。これらの点は平面上に規則正しく並びます。この並び方そのものを、まず調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">格子</h2>

            <ContentBox type="definition" title="Definition 2.1-1 (格子)">
                <p><InlineMath math="\omega_1, \omega_2 \in \mathbb{C}" /> が実数体上1次独立のとき、次の集合を<b>格子（lattice）</b>という。</p>
                <BlockMath math="\Lambda = \omega_1\mathbb{Z} + \omega_2\mathbb{Z}" />
                <p><InlineMath math="(\omega_1, \omega_2)" /> をその<b>基底</b>という。順序を入れ替えて <InlineMath math="\mathrm{Im}(\omega_2/\omega_1) > 0" /> となるように規格化し、<InlineMath math="\tau = \omega_2/\omega_1" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (正方格子と六角格子)">
                <p><InlineMath math="\mathbb{Z} + i\mathbb{Z}" /> はガウス整数の全体で、<b>正方格子</b>という。<InlineMath math="\rho = e^{2\pi i/3}" /> とした <InlineMath math="\mathbb{Z} + \rho\mathbb{Z}" /> は、正三角形を敷き詰めた頂点の全体で、<b>六角格子</b>という。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>正方格子と六角格子。</>}>
                <Fig2_1_1 />
            </Figure>
            <p className="leading-relaxed">格子を指定する2つの基底は、一意には決まりません。異なる基底が同じ格子を作る条件を知っておくと、格子の性質と基底の性質を区別できます。</p>

            <p className="leading-relaxed">同じ格子に、基底の取り方は無数にあります。次の命題はその関係を述べます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (基底の変換)">
                <p>規格化された基底 <InlineMath math="(\omega_1, \omega_2)" /> と <InlineMath math="(\omega_1', \omega_2')" /> が同じ格子を生成することは、行列式が <InlineMath math="1" /> の整数行列を用いて次のように書けることと同値である。</p>
                <BlockMath math="\begin{pmatrix}\omega_2' \\ \omega_1'\end{pmatrix} = \begin{pmatrix}a & b \\ c & d\end{pmatrix} \begin{pmatrix}\omega_2 \\ \omega_1\end{pmatrix}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同じ格子を生成するなら、整数行列 <InlineMath math="M" /> で新しい基底が書け、逆も整数行列 <InlineMath math="N" /> で書ける。<InlineMath math="MN = I" /> より <InlineMath math="\det M = \pm1" /> である。<InlineMath math="\tau' = (a\tau + b)/(c\tau + d)" /> について</p>
                <BlockMath math="\mathrm{Im}\,\tau' = \frac{(ad - bc)\,\mathrm{Im}\,\tau}{|c\tau + d|^2}" />
                <p>なので、両方が規格化されていれば <InlineMath math="\det M = 1" /> である。逆に <InlineMath math="\det M = 1" /> なら <InlineMath math="M^{-1}" /> も整数行列で、2つの基底は同じ格子を生成する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">行列式が <InlineMath math="1" /> の整数行列のなす群を <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> と書きます。この群の作用は第8章で詳しく調べます。</p>

            <ContentBox type="example" title="Example 2.1-2 (別の基底)">
                <p>正方格子では、<InlineMath math="(1, i)" /> の代わりに <InlineMath math="(1, 1 + i)" /> や <InlineMath math="(i, -1)" /> をとれる。どちらも行列式 <InlineMath math="1" /> の変換で得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">格子の点は飛び飛びに並んでいるので、平面はそれを頂点とする合同な平行四辺形に分割されます。周期関数の値は、その1枚の上で決まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本周期平行四辺形</h2>

            <ContentBox type="definition" title="Definition 2.1-2 (基本周期平行四辺形)">
                <p><InlineMath math="a \in \mathbb{C}" /> に対し、次の集合を<b>基本周期平行四辺形（fundamental parallelogram）</b>という。</p>
                <BlockMath math="P_a = \{a + s\omega_1 + t\omega_2 : 0 \le s, t < 1\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (正方格子の場合)">
                <p><InlineMath math="\mathbb{Z} + i\mathbb{Z}" /> では、<InlineMath math="P_0" /> は半開の単位正方形である。<InlineMath math="a" /> を少しずらすと、境界に特定の点が乗らないようにできる。</p>
            </ContentBox>
            <p className="leading-relaxed">平行移動すると、平行四辺形は平面を隙間も重なりもなく覆います。</p>

            <p className="leading-relaxed">この事実により、周期をもつ関数の性質は、有限の大きさをもつ1枚の図形の上で調べれば十分になります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (代表元の一意性)">
                <p>任意の <InlineMath math="z \in \mathbb{C}" /> に対し、<InlineMath math="z - \omega \in P_a" /> となる <InlineMath math="\omega \in \Lambda" /> がただ1つ存在する。また <InlineMath math="P_a" /> の面積は <InlineMath math="|\mathrm{Im}(\overline{\omega_1}\omega_2)|" /> で、基底の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z - a = s\omega_1 + t\omega_2" />（<InlineMath math="s, t" /> は実数）とただ1通りに書ける。<InlineMath math="s, t" /> の整数部分を <InlineMath math="m, n" /> として <InlineMath math="\omega = m\omega_1 + n\omega_2" /> とすればよく、一意性も整数部分の一意性による。面積は2辺のベクトルの外積の絶対値である。基底を変換すると面積は <InlineMath math="|\det M| = 1" /> 倍になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここまでは、格子が与えられたとして議論しました。逆に、どのような点の集まりが格子になるのかを、群の性質だけから特定します。</p>

            <p className="leading-relaxed">格子は、次の意味で「離散的」な部分群の典型です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (離散部分群の分類)">
                <p><InlineMath math="\mathbb{C}" /> の加法に関する離散部分群は、<InlineMath math="\{0\}" />、<InlineMath math="\omega\mathbb{Z}" />（<InlineMath math="\omega \ne 0" />）、格子のいずれかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G \ne \{0\}" /> を離散部分群とする。有界な範囲の元は有限個だから、絶対値が最小の <InlineMath math="0" /> でない元 <InlineMath math="\omega_1" /> がある。<InlineMath math="G \subset \mathbb{R}\omega_1" /> なら、割り算の余りの最小性より <InlineMath math="G = \omega_1\mathbb{Z}" /> である。そうでなければ、<InlineMath math="\mathbb{R}\omega_1" /> に属さない元のうち、直線 <InlineMath math="\mathbb{R}\omega_1" /> との距離が最小の <InlineMath math="\omega_2" /> がとれる。任意の <InlineMath math="\omega \in G" /> を <InlineMath math="s\omega_1 + t\omega_2" /> と書き、<InlineMath math="t" /> の小数部分を引くと、距離の最小性より <InlineMath math="t" /> は整数である。残りは <InlineMath math="\mathbb{R}\omega_1" /> の元だから <InlineMath math="\omega_1" /> の整数倍となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="周期は3つ以上にならない">
                <p>Theorem 2.1-1 は、独立な周期は高々2つであることを意味します。たとえば <InlineMath math="1" /> と <InlineMath math="\sqrt2" /> をともに含む部分群は <InlineMath math="\mathbb{R}" /> で稠密になり、離散ではありません。2.3節で見るように、定数でない有理型関数の周期の全体は離散なので、二重周期が最大の周期性です。</p>
            </ContentBox>
            <p className="leading-relaxed">格子、基底、基本領域という3つの言葉が、以後の議論の土台になります。次節では、平面を格子で割って得られる曲面を調べます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>格子は <InlineMath math="\mathbb{R}" /> 上独立な2数の整数結合で、基底は <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> で移り合う（Definition 2.1-1、Proposition 2.1-1）。</li>
                    <li>基本周期平行四辺形は、各剰余類の代表をちょうど1つ含む（Definition 2.1-2、Proposition 2.1-2）。</li>
                    <li>離散部分群の階数は高々 <InlineMath math="2" /> である（Theorem 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
