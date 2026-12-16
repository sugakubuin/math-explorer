import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4184 } from '../figures/Figures';

export default function SkorokhodRepresentation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">弱収束は分布についての条件で、確率変数の値が近づくことは何も要求しません。独立な同じ分布の列は、分布としては最初から収束していますが、値は少しも近づきません。一方、概収束していれば、優収束定理などの強い道具が使えます。</p>

            <p className="leading-relaxed">スコロホッドの表現定理は、分布を変えずに確率変数を取り替えて、概収束させられることを主張します。実数値の場合は、分位点関数を使って簡単に構成できました（3-7 確率論I の Theorem 6.4-2）。一般の空間には分布関数も分位点関数もないので、空間を細かく分割する方法で構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様乱数からの構成</h2>

            <p className="leading-relaxed">まず、区間 <InlineMath math="[0, 1)" /> とルベーグ測度という1つの確率空間の上に、必要な確率変数がすべて作れることを確かめます。必要なのは、独立な一様乱数を可算個用意することと、任意の分布を一様乱数から作ることです。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (独立な一様乱数の列)">
                <p><InlineMath math="\Omega = [0, 1)" /> とルベーグ測度の上に、独立で <InlineMath math="[0,1]" /> の一様分布に従う確率変数の列 <InlineMath math="U_1, U_2, \ldots" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega" /> の2進展開の第 <InlineMath math="k" /> 桁を <InlineMath math="\varepsilon_k(\omega)" /> とする。最初の <InlineMath math="k" /> 桁を指定した集合は長さ <InlineMath math="2^{-k}" /> の区間だから、<InlineMath math="\varepsilon_1, \varepsilon_2, \ldots" /> は独立で、各桁は確率 <InlineMath math="1/2" /> ずつで <InlineMath math="0" />、<InlineMath math="1" /> をとる。</p>
                <p className="mt-2">番号の全体を、可算個の無限部分列 <InlineMath math="k(i,1), k(i,2), \ldots" /> に重なりなく分け、<InlineMath math="\displaystyle U_i = \sum_j \varepsilon_{k(i,j)} 2^{-j}" /> とおく。異なる <InlineMath math="i" /> は異なる桁を使うので、<InlineMath math="U_i" /> は独立である。<InlineMath math="U_i" /> が長さ <InlineMath math="2^{-m}" /> の2進区間に入る確率は <InlineMath math="2^{-m}" /> だから、<InlineMath math="U_i" /> は一様分布に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一様乱数が用意できたので、次はそれを好きな分布をもつ確率変数に変換します。空間が完備で可分であることが効きます。</p>

            <ContentBox type="lemma" title="Lemma 1.4-2 (一般の分布の構成)">
                <p><InlineMath math="S" /> を完備可分な距離空間、<InlineMath math="\mu" /> を <InlineMath math="S" /> 上の確率測度とする。可測写像 <InlineMath math="f : [0, 1) \to S" /> で、ルベーグ測度の像が <InlineMath math="\mu" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を直径 <InlineMath math="1/2" /> 未満のボレル集合に可算分割し、各集合をさらに直径が <InlineMath math="2^{-k}" /> 未満の集合に分割していく。対応して <InlineMath math="[0,1)" /> を、長さが各集合の <InlineMath math="\mu" /> の値に等しい区間に入れ子状に分割する。測度が正の集合から点を1つずつ選び、<InlineMath math="u" /> が属する第 <InlineMath math="k" /> 段の区間に対応する点を <InlineMath math="f_k(u)" /> とする。</p>
                <p className="mt-2">分割は入れ子だから <InlineMath math="f_k(u)" /> はコーシー列で、完備性より極限 <InlineMath math="f(u)" /> がある。有界リプシッツ関数 <InlineMath math="g" /> について</p>
                <BlockMath math="\int_0^1 g(f_k(u)) \, du \to \int g \, d\mu" />
                <p className="mt-2">となる。左辺は <InlineMath math="\displaystyle \int_0^1 g(f(u)) \, du" /> にも収束するので、Proposition 1.1-2 より <InlineMath math="f" /> の分布は <InlineMath math="\mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">構成の様子は、有限個の点の場合に見るとわかりやすくなります。</p>

            <ContentBox type="example" title="Example 1.4-1 (区間の一様分布の分割)">
                <p><InlineMath math="\mu" /> が点 <InlineMath math="a" />、<InlineMath math="b" />、<InlineMath math="c" /> に確率 <InlineMath math="0.5" />、<InlineMath math="0.3" />、<InlineMath math="0.2" /> をもつとする。<InlineMath math="f(u)" /> を、<InlineMath math="u < 0.5" /> で <InlineMath math="a" />、<InlineMath math="0.5 \leq u < 0.8" /> で <InlineMath math="b" />、<InlineMath math="0.8 \leq u" /> で <InlineMath math="c" /> と定めれば、<InlineMath math="f" /> の分布は <InlineMath math="\mu" /> である。分割の区間の長さが、そのまま確率になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スコロホッドの表現定理</h2>

            <p className="leading-relaxed">2つの補題を組み合わせます。極限の確率変数 <InlineMath math="Y" /> を先に作り、<InlineMath math="Y" /> がどの小集合に入ったかに応じて、<InlineMath math="X_n" /> を同じ小集合の中から選びます。分布を正確に <InlineMath math="\mu_n" /> にするために、わずかな確率で帳尻を合わせます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (スコロホッドの表現定理)">
                <p><InlineMath math="S" /> を完備可分な距離空間とし、<InlineMath math="\mu_n \Rightarrow \mu" /> とする。このとき1つの確率空間の上に、分布が <InlineMath math="\mu_n" /> の確率変数 <InlineMath math="X_n" /> と、分布が <InlineMath math="\mu" /> の確率変数 <InlineMath math="Y" /> があって</p>
                <BlockMath math="X_n \to Y \quad \text{a.s.}" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="k" /> で、半径が <InlineMath math="2^{-k-2}" /> と <InlineMath math="2^{-k-1}" /> の間で、球の境界の <InlineMath math="\mu" /> 測度が <InlineMath math="0" /> となる球をとる。このような半径は、可算個を除くすべてである。球を順に重なりを除いて、直径が <InlineMath math="2^{-k}" /> 未満で境界の測度が <InlineMath math="0" /> の集合 <InlineMath math="B_1, \ldots, B_N" /> と、残り <InlineMath math="B_0" /> を作り、<InlineMath math="\mu(B_0) < 2^{-k}" /> とする。</p>
                <p className="mt-2">Theorem 1.1-1 の (5) より、番号 <InlineMath math="n_k" /> 以降の <InlineMath math="n" /> では、すべての <InlineMath math="i \leq N" /> で次が成り立つ。<InlineMath math="n_k" /> は増大するようにとる。</p>
                <BlockMath math="\mu_n(B_i) \geq (1 - 2^{-k}) \mu(B_i)" />
                <p className="mt-2"><InlineMath math="n_k \leq n < n_{k+1}" /> の <InlineMath math="n" /> に対して、次の <InlineMath math="\rho_n" /> は確率測度になる。</p>
                <BlockMath math="\begin{aligned} \rho_n(A) = 2^k \Big( \mu_n(A) - (1 - 2^{-k}) \\ \times \sum_{i=0}^N \mu_n(A \mid B_i) \mu(B_i) \Big) \end{aligned}" />
                <p className="mt-2">Lemma 1.4-1 と Lemma 1.4-2 より、独立な確率変数として、分布 <InlineMath math="\mu" /> の <InlineMath math="Y" />、一様分布の <InlineMath math="\xi" />、分布 <InlineMath math="\mu_n(\cdot \mid B_i)" /> の <InlineMath math="V_{n,i}" />、分布 <InlineMath math="\rho_n" /> の <InlineMath math="Z_n" /> が作れる。<InlineMath math="\xi \leq 1 - 2^{-k}" /> かつ <InlineMath math="Y \in B_i" /> のとき <InlineMath math="X_n = V_{n,i}" />、<InlineMath math="\xi > 1 - 2^{-k}" /> のとき <InlineMath math="X_n = Z_n" /> とする。<InlineMath math="\rho_n" /> の定義から、<InlineMath math="X_n" /> の分布は <InlineMath math="\mu_n" /> である。<InlineMath math="n < n_1" /> の <InlineMath math="X_n" /> は分布 <InlineMath math="\mu_n" /> で任意にとる。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \sum_k \mu(B_0) < \infty" /> だから、ボレル＝カンテリの補題より、大きい <InlineMath math="k" /> では <InlineMath math="Y \notin B_0" /> である。また <InlineMath math="\xi < 1" /> だから、大きい <InlineMath math="k" /> では <InlineMath math="\xi \leq 1 - 2^{-k}" /> である。このとき <InlineMath math="X_n" /> と <InlineMath math="Y" /> は同じ <InlineMath math="B_i" />（<InlineMath math="i \geq 1" />）に属し、距離は <InlineMath math="2^{-k}" /> 未満である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>表現定理の構成の考え方。極限の点が属する小集合と同じ集合から、近似の点を選ぶ。</>}>
                <Fig4184 />
            </Figure>

            <ContentBox type="example" title="Example 1.4-2 (ディラック測度と一様分布)">
                <p><InlineMath math="\mu_n" /> を <InlineMath math="[0, 1 + 1/n]" /> の一様分布とする。<InlineMath math="U" /> を一様乱数として <InlineMath math="X_n = (1 + 1/n) U" />、<InlineMath math="Y = U" /> とおくと、分布はそれぞれ <InlineMath math="\mu_n" />、<InlineMath math="\mu" /> で、<InlineMath math="|X_n - Y| \leq 1/n" /> である。すべての標本点で収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">表現定理を使うと、分布についての主張を、各点収束の議論に置き換えられます。前の節の距離への応用を述べます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (有界な空間のワッサーシュタイン距離)">
                <p><InlineMath math="S" /> を有界な完備可分距離空間とする。このとき <InlineMath math="\mu_n \Rightarrow \mu" /> と <InlineMath math="W_p(\mu_n, \mu) \to 0" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W_p(\mu_n, \mu) \to 0" /> ならば、Proposition 1.3-1 と Theorem 1.3-1 より弱収束する。逆に <InlineMath math="\mu_n \Rightarrow \mu" /> とし、Theorem 1.4-1 の <InlineMath math="X_n" />、<InlineMath math="Y" /> をとる。<InlineMath math="(X_n, Y)" /> の分布は <InlineMath math="\mu_n" /> と <InlineMath math="\mu" /> のカップリングだから</p>
                <BlockMath math="W_p(\mu_n, \mu)^p \leq E[d(X_n, Y)^p]" />
                <p className="mt-2">である。<InlineMath math="d" /> は有界なので、有界収束定理より右辺は <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系は、分布についての収束を、確率変数の期待値の収束に置き換える例になっています。同じ方法はモーメントにも使えます。</p>

            <ContentBox type="example" title="Example 1.4-3 (モーメントの収束)">
                <p><InlineMath math="\mu_n" /> がすべて <InlineMath math="[-1, 1]" /> に乗り、<InlineMath math="\mu_n \Rightarrow \mu" /> とする。表現定理で <InlineMath math="X_n \to Y" /> a.s. となる実現をとると、<InlineMath math="|X_n| \leq 1" /> だから有界収束定理より、すべての <InlineMath math="m" /> で <InlineMath math="E[X_n^m] \to E[Y^m]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定理を使うときの注意を述べておきます。</p>

            <ContentBox type="remark" title="表現定理が保存しないもの">
                <p>表現定理が作る <InlineMath math="X_n" /> は、各 <InlineMath math="n" /> の分布だけが元と同じです。異なる <InlineMath math="n" /> の間の関係は、まったく別のものになります。元の列が独立であっても、作り直した列は強く依存します。したがって、分布だけで決まる主張を調べるときには使えますが、列全体の性質を調べるときには使えません。</p>
            </ContentBox>

            <p className="leading-relaxed">表現定理により、分布の収束についての多くの結果は、実数列の収束と優収束定理の組み合わせに帰着します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1つの一様乱数から、独立な可算個の一様乱数と任意の分布が作れる。</li>
                    <li>弱収束する分布は、概収束する確率変数として実現できる。</li>
                    <li>有界な空間では、弱収束とワッサーシュタイン距離の収束が一致する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この章で、弱収束の基本的な道具がそろいました。次の章では、実数の場合に戻り、中心極限定理をより詳しく調べます。</p>
        </section>
    );
}
