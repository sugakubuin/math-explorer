import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4145 } from '../figures/Figures';

export default function Content4_14_2_6() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">低い次元の例には、四元数や行列環が規則的に現れていました。この節では、次元が大きいクリフォード代数を、小さいクリフォード代数のテンソル積に分解することで、すべての場合を決定します。結果は、実数体上では8、複素数体上では2の周期をもつという美しいものです。</p>

            <p className="leading-relaxed">道具は有限次元の代数のテンソル積です。環論で定義したように、<InlineMath math="A \otimes_K B" /> の積は <InlineMath math="(a \otimes b)(a' \otimes b') = a a' \otimes b b'" /> で与えられます。<InlineMath math="A \otimes 1" /> と <InlineMath math="1 \otimes B" /> の元は互いに可換です。ところが、クリフォード代数の直交するベクトルは反可換です。この違いを、体積元を掛けるという工夫で吸収します。</p>

            <p className="leading-relaxed">たとえば <InlineMath math="\mathrm{Cl}_{0,4}" /> は16次元の代数ですが、定義から直接その構造を読み取るのは大変です。これを4次元の代数2つのテンソル積に分けられれば、すでに分かっている行列環と四元数の計算に帰着できます。そのために、まず一般の次元で使える分解を用意します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本となる同型</h2>

            <p className="leading-relaxed">次の定理が分類の中心です。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (テンソル積による次元の引き下げ)">
                <p>非負整数 <InlineMath math="n, r, s" /> について、次の実代数の同型がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Cl}_{0,n+2} &\cong \mathrm{Cl}_{n,0} \otimes \mathrm{Cl}_{0,2}, \\ \mathrm{Cl}_{n+2,0} &\cong \mathrm{Cl}_{0,n} \otimes \mathrm{Cl}_{2,0}, \\ \mathrm{Cl}_{r+1,s+1} &\cong \mathrm{Cl}_{r,s} \otimes \mathrm{Cl}_{1,1} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式を示す。<InlineMath math="\mathrm{Cl}_{n,0}" /> の生成元を <InlineMath math="f_i" />、<InlineMath math="\mathrm{Cl}_{0,2}" /> の生成元を <InlineMath math="g_1, g_2" /> とし、<InlineMath math="\omega = g_1 g_2" /> とおく。<InlineMath math="\omega^2 = -1" /> で、<InlineMath math="\omega" /> は <InlineMath math="g_1, g_2" /> と反可換である。<InlineMath math="\mathrm{Cl}_{0,n+2}" /> の生成元を</p>
                <BlockMath math="\begin{aligned} e_i &\mapsto f_i \otimes \omega \quad (i \leq n), \\ e_{n+j} &\mapsto 1 \otimes g_j \quad (j = 1, 2) \end{aligned}" />
                <p className="mt-2">と送る。像の2乗はすべて <InlineMath math="-1" /> で、互いに反可換である。よって普遍性から代数準同型が得られる。</p>
                <p className="mt-2">像は <InlineMath math="1 \otimes g_j" /> を含むので <InlineMath math="1 \otimes \omega" /> を含み、したがって <InlineMath math="f_i \otimes 1" /> も含む。ゆえに全射であり、両辺の次元は <InlineMath math="2^{n+2}" /> なので同型である。</p>
                <p className="mt-2">第2式は、<InlineMath math="g_j^2 = 1" /> の <InlineMath math="\mathrm{Cl}_{2,0}" /> を使って同じように示す。このときも <InlineMath math="\omega^2 = -1" /> だから、<InlineMath math="(f_i \otimes \omega)^2 = 1" /> になる。第3式は、<InlineMath math="\mathrm{Cl}_{1,1}" /> では <InlineMath math="\omega^2 = 1" /> なので、<InlineMath math="f_i" /> の2乗の符号が保たれることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、右辺に現れるテンソル積を計算するための公式を集めます。</p>

            <ContentBox type="lemma" title="Lemma 2.6-1 (行列環と四元数のテンソル積)">
                <p>次の実代数の同型がある。<InlineMath math="A" /> は有限次元の実代数とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M_m(\mathbb{R}) \otimes A \cong M_m(A)" />、<InlineMath math="M_m(\mathbb{R}) \otimes M_n(\mathbb{R}) \cong M_{mn}(\mathbb{R})" /></li>
                    <li><InlineMath math="\mathbb{C} \otimes \mathbb{C} \cong \mathbb{C} \times \mathbb{C}" /></li>
                    <li><InlineMath math="\mathbb{C} \otimes \mathbb{H} \cong M_2(\mathbb{C})" /></li>
                    <li><InlineMath math="\mathbb{H} \otimes \mathbb{H} \cong M_4(\mathbb{R})" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1：<InlineMath math="E_{ij} \otimes a \mapsto a E_{ij}" /> は積を保ち、基底を基底に移す。<InlineMath math="M_m(M_n(\mathbb{R})) = M_{mn}(\mathbb{R})" /> である。</p>
                <p className="mt-2">第2：<InlineMath math="a \otimes b \mapsto (ab, a \bar{b})" /> は準同型である。<InlineMath math="1 \otimes 1, i \otimes 1, 1 \otimes i, i \otimes i" /> の像 <InlineMath math="(1,1), (i,i), (i,-i), (-1,1)" /> は一次独立なので、同型である。</p>
                <p className="mt-2">第3：<InlineMath math="\mathbb{H}" /> を <InlineMath math="i \mapsto i \sigma_3" />、<InlineMath math="j \mapsto i \sigma_2" /> で <InlineMath math="M_2(\mathbb{C})" /> に埋め込み、<InlineMath math="\mathbb{C}" /> はスカラー行列とする。両者は可換なので準同型が得られる。像は <InlineMath math="\mathbb{C}" /> 上で <InlineMath math="M_2(\mathbb{C})" /> の基底を含むから全射で、実次元はともに <InlineMath math="8" /> である。</p>
                <p className="mt-2">第4：共役 <InlineMath math="x \mapsto \bar{x}" /> により <InlineMath math="\mathbb{H} \cong \mathbb{H}^{\mathrm{op}}" /> である。中心的単純環について <InlineMath math="A \otimes A^{\mathrm{op}} \cong M_d(\mathbb{R})" />、<InlineMath math="d = \dim A" /> が成り立つ（3-9 環論 の Theorem 12.4-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理と補題を組み合わせると、周期性が現れます。</p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (実クリフォード代数の周期性)">
                <p>すべての <InlineMath math="n \geq 0" /> について</p>
                <BlockMath math="\begin{aligned} \mathrm{Cl}_{0,n+8} &\cong \mathrm{Cl}_{0,n} \otimes M_{16}(\mathbb{R}), \\ \mathrm{Cl}_{n+8,0} &\cong \mathrm{Cl}_{n,0} \otimes M_{16}(\mathbb{R}) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基本の同型の第1式と第2式を続けて使うと</p>
                <BlockMath math="\mathrm{Cl}_{0,n+4} \cong \mathrm{Cl}_{n+2,0} \otimes \mathbb{H} \cong \mathrm{Cl}_{0,n} \otimes M_2(\mathbb{R}) \otimes \mathbb{H}" />
                <p className="mt-2">となる。これを2回使うと、後ろの因子は <InlineMath math="M_2(\mathbb{R}) \otimes M_2(\mathbb{R}) \otimes \mathbb{H} \otimes \mathbb{H}" /> であり、補題から <InlineMath math="M_{16}(\mathbb{R})" /> に同型である。<InlineMath math="\mathrm{Cl}_{n+8,0}" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって、<InlineMath math="n" /> が <InlineMath math="0" /> から <InlineMath math="7" /> までの場合を知れば、すべての場合が分かります。</p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (実クリフォード代数の表)">
                <p><InlineMath math="n = 0, \ldots, 7" /> について、<InlineMath math="\mathrm{Cl}_{0,n}" /> と <InlineMath math="\mathrm{Cl}_{n,0}" /> は次の表のようになる。<InlineMath math="A^2" /> は <InlineMath math="A \times A" /> を表す。</p>
                <BlockMath math="\begin{array}{c|cc} n & \mathrm{Cl}_{0,n} & \mathrm{Cl}_{n,0} \\ \hline 0 & \mathbb{R} & \mathbb{R} \\ 1 & \mathbb{C} & \mathbb{R}^2 \\ 2 & \mathbb{H} & M_2(\mathbb{R}) \\ 3 & \mathbb{H}^2 & M_2(\mathbb{C}) \\ 4 & M_2(\mathbb{H}) & M_2(\mathbb{H}) \\ 5 & M_4(\mathbb{C}) & M_2(\mathbb{H})^2 \\ 6 & M_8(\mathbb{R}) & M_4(\mathbb{H}) \\ 7 & M_8(\mathbb{R})^2 & M_8(\mathbb{C}) \end{array}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \leq 2" /> は第2.4節の結果である。<InlineMath math="n \geq 3" /> では、基本の同型により <InlineMath math="\mathrm{Cl}_{0,n} \cong \mathrm{Cl}_{n-2,0} \otimes \mathbb{H}" />、<InlineMath math="\mathrm{Cl}_{n,0} \cong \mathrm{Cl}_{0,n-2} \otimes M_2(\mathbb{R})" /> である。表を上の行から順に使い、補題でテンソル積を計算すれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第3の同型から <InlineMath math="\mathrm{Cl}_{r,s}" /> は、<InlineMath math="\mathrm{Cl}_{r-s,0}" /> または <InlineMath math="\mathrm{Cl}_{0,s-r}" /> に行列環を掛けたものになります。表の二つの列を見比べると、<InlineMath math="\mathrm{Cl}_{m,0}" /> の型は <InlineMath math="\mathrm{Cl}_{0,8-m}" /> の型と一致しています。つまり、実クリフォード代数の型は <InlineMath math="s - r" /> を <InlineMath math="8" /> で割った余りで決まります。<InlineMath math="\mathrm{Cl}_{0,n}" /> の型の並びを円周上に描くと、次のようになります。</p>

            <Figure label="Figure 2.6-1" caption={<><InlineMath math="\mathrm{Cl}_{0,n}" /> の型の周期性。<InlineMath math="n" /> を <InlineMath math="8" /> で割った余りで型が決まり、8増えるごとに行列の次数が16倍になる</>}>
                <Fig4145 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素クリフォード代数</h2>

            <p className="leading-relaxed">複素数体上では、非退化な二次形式は次元だけで決まります。そのクリフォード代数を <InlineMath math="\mathrm{Cl}_n(\mathbb{C})" /> と書きます。事情はさらに簡単です。</p>

            <ContentBox type="theorem" title="Theorem 2.6-3 (複素クリフォード代数の分類)">
                <p>次の同型がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Cl}_{2m}(\mathbb{C}) &\cong M_{2^m}(\mathbb{C}), \\ \mathrm{Cl}_{2m+1}(\mathbb{C}) &\cong M_{2^m}(\mathbb{C})^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Cl}_2(\mathbb{C})" /> の生成元 <InlineMath math="g_1, g_2" />（<InlineMath math="g_j^2 = 1" />）に対し、<InlineMath math="\omega = i g_1 g_2" /> とおくと <InlineMath math="\omega^2 = 1" /> で、<InlineMath math="\omega" /> は <InlineMath math="g_j" /> と反可換である。基本の同型と同じく <InlineMath math="e_k \mapsto f_k \otimes \omega" />、<InlineMath math="e_{n+j} \mapsto 1 \otimes g_j" /> と定めて</p>
                <BlockMath math="\mathrm{Cl}_{n+2}(\mathbb{C}) \cong \mathrm{Cl}_n(\mathbb{C}) \otimes \mathrm{Cl}_2(\mathbb{C})" />
                <p className="mt-2">を得る。四元数環の行列表示から <InlineMath math="\mathrm{Cl}_2(\mathbb{C}) \cong M_2(\mathbb{C})" /> である。<InlineMath math="\mathrm{Cl}_0 = \mathbb{C}" />、<InlineMath math="\mathrm{Cl}_1 = \mathbb{C}[x]/(x^2 - 1) \cong \mathbb{C}^2" /> から帰納法で従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理と実数の場合の表を合わせると、有限次元の非退化なクリフォード代数は、すべて行列環かその2つの直積として書けることになります。第3章でスピノールを構成するときには、この事実を、行列の作用する空間を具体的に作るという形で使います。</p>

            <ContentBox type="remark" title="ボットの周期性">
                <p>クリフォード代数の周期 <InlineMath math="2" /> と <InlineMath math="8" /> は、偶然の現象ではありません。位相幾何学には、ユニタリ群と直交群のホモトピー群がそれぞれ周期 <InlineMath math="2" /> と周期 <InlineMath math="8" /> をもつという、ボットの周期性定理があります。クリフォード代数の分類は、この定理の代数的な影であり、K理論という分野で両者が結びつきます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、クリフォード代数の構造は、完全に分かりました。次の章では、クリフォード代数の中の可逆な元を使って、回転を表す群を作ります。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クリフォード代数は、2次元ずつテンソル因子として切り出せる。</li>
                    <li>実クリフォード代数は周期 <InlineMath math="8" /> で、型は符号の差を <InlineMath math="8" /> で割った余りで決まる。</li>
                    <li>複素クリフォード代数は周期 <InlineMath math="2" /> で、偶数次元では行列環、奇数次元では行列環の直積である。</li>
                    <li>テンソル積の計算は、行列単位と四元数の公式に帰着する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
