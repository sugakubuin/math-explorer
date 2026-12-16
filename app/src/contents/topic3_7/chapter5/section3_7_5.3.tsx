import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfConditionalExpectation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.2 の定義は抽象的ですが、そこから導かれる性質を使えば、条件付き期待値は普通の期待値とほとんど同じ感覚で計算できます。証明の方針はすべて同じで、「候補となる確率変数が Definition 5.2-1 の 2 条件を満たすことを確かめ、一意性（Theorem 5.2-1）で結論する」というものです。この節では、基本性質、タワー性、取り出し性を示し、最後に条件付き期待値が 2 乗誤差を最小にする最良の予測であることを証明します。以下、等式や不等式はすべてほとんど確実に成り立つという意味です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本性質</h2>

            <p className="leading-relaxed">
                まず、期待値の基本性質（Theorem 3.2-1）に対応する性質をまとめます。最後の 2 つは、情報 <InlineMath math="\mathcal{G}" /> が <InlineMath math="X" /> を完全に決める場合と、<InlineMath math="X" /> について何も教えない場合にあたります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (条件付き期待値の基本性質)">
                <p><InlineMath math="X, Y" /> を可積分、<InlineMath math="a, b \in \mathbb{R}" />、<InlineMath math="\mathcal{G}" /> を部分 <InlineMath math="\sigma" />-加法族とする。</p>
                <p>(1) 線形性：<InlineMath math="E[aX + bY \mid \mathcal{G}] = aE[X \mid \mathcal{G}] + bE[Y \mid \mathcal{G}]" />。</p>
                <p>(2) 単調性：<InlineMath math="X \le Y" /> なら <InlineMath math="E[X \mid \mathcal{G}] \le E[Y \mid \mathcal{G}]" />。</p>
                <p>(3) <InlineMath math="|E[X \mid \mathcal{G}]| \le E[|X| \mid \mathcal{G}]" />。</p>
                <p>(4) <InlineMath math="E\big[E[X \mid \mathcal{G}]\big] = E[X]" />。</p>
                <p>(5) <InlineMath math="X" /> が <InlineMath math="\mathcal{G}" />-可測なら <InlineMath math="E[X \mid \mathcal{G}] = X" />。</p>
                <p>(6) <InlineMath math="\sigma(X)" /> と <InlineMath math="\mathcal{G}" /> が独立なら <InlineMath math="E[X \mid \mathcal{G}] = E[X]" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="aE[X \mid \mathcal{G}] + bE[Y \mid \mathcal{G}]" /> は <InlineMath math="\mathcal{G}" />-可測で可積分であり、<InlineMath math="G \in \mathcal{G}" /> 上での積分は期待値の線形性より <InlineMath math="aE[X 1_G] + bE[Y 1_G] = E[(aX + bY)1_G]" /> となる。一意性より主張が従う。</p>
                <p>(2) (1) より <InlineMath math="W = E[Y \mid \mathcal{G}] - E[X \mid \mathcal{G}]" /> は <InlineMath math="E[Y - X \mid \mathcal{G}]" /> である。<InlineMath math="G = \{W < 0\} \in \mathcal{G}" /> とおくと、<InlineMath math="E[W 1_G] = E[(Y - X)1_G] \ge 0" /> である。一方 <InlineMath math="W 1_G \le 0" /> なので <InlineMath math="W 1_G = 0" /> となり（Theorem 3.2-1 (4)）、<InlineMath math="P(G) = 0" /> である。</p>
                <p>(3) <InlineMath math="-|X| \le X \le |X|" /> に (2) と (1) を適用すればよい。</p>
                <p>(4) 定義の条件 (2) で <InlineMath math="G = \Omega" /> とすればよい。</p>
                <p>(5) <InlineMath math="X" /> 自身が定義の 2 条件を満たす。</p>
                <p>(6) 定数 <InlineMath math="E[X]" /> は <InlineMath math="\mathcal{G}" />-可測である。<InlineMath math="G \in \mathcal{G}" /> について、<InlineMath math="X" /> と <InlineMath math="1_G" /> は独立なので、Theorem 4.3-1 より <InlineMath math="E[X 1_G] = E[X]P(G) = E[E[X]\,1_G]" /> となる。一意性より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これらを組み合わせると、独立な変数を含む条件付き期待値がすぐに計算できます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (独立な変数の和)">
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> が独立で可積分なら、(1)(5)(6) より</p>
                <BlockMath math="E[X + Y \mid Y] = E[X \mid Y] + E[Y \mid Y] = E[X] + Y" />
                <p>である。たとえば 2 個のサイコロの目の和を、2 個目の目 <InlineMath math="Y" /> を知ったうえで予測すると <InlineMath math="7/2 + Y" /> となる。Example 5.1-2 の、和を知って 1 個目を予測する問題とは向きが逆であることに注意する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">タワー性と取り出し性</h2>

            <p className="leading-relaxed">
                情報が 2 段階ある場合を考えます。<InlineMath math="\mathcal{H} \subset \mathcal{G}" /> は、<InlineMath math="\mathcal{H}" /> の情報が <InlineMath math="\mathcal{G}" /> の情報より少ないことを表します。多くの情報で予測してから少ない情報で予測し直すと、はじめから少ない情報で予測したのと同じになります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (タワー性)">
                <p><InlineMath math="X" /> を可積分、<InlineMath math="\mathcal{H} \subset \mathcal{G}" /> を部分 <InlineMath math="\sigma" />-加法族とすると</p>
                <BlockMath math="E\big[E[X \mid \mathcal{G}] \mid \mathcal{H}\big] = E[X \mid \mathcal{H}] = E\big[E[X \mid \mathcal{H}] \mid \mathcal{G}\big]" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 の等式：<InlineMath math="Z = E[X \mid \mathcal{H}]" /> は <InlineMath math="\mathcal{H}" />-可測で可積分である。<InlineMath math="H \in \mathcal{H}" /> なら <InlineMath math="H \in \mathcal{G}" /> でもあるので</p>
                <BlockMath math="E\big[E[X \mid \mathcal{G}]\,1_H\big] = E[X 1_H] = E[Z 1_H]" />
                <p>となる。よって <InlineMath math="Z" /> は <InlineMath math="E[X \mid \mathcal{G}]" /> の <InlineMath math="\mathcal{H}" /> に関する条件付き期待値である。</p>
                <p>第 2 の等式：<InlineMath math="E[X \mid \mathcal{H}]" /> は <InlineMath math="\mathcal{H}" />-可測なので <InlineMath math="\mathcal{G}" />-可測でもあり、Theorem 5.3-1 (5) より従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathcal{H} = \{\emptyset, \Omega\}" /> とすれば、タワー性は Theorem 5.3-1 (4) になります。次の取り出し性は、<InlineMath math="\mathcal{G}" /> の情報で決まる量は条件付き期待値の中で定数のように扱える、という性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (取り出し性)">
                <p><InlineMath math="X" /> を可積分、<InlineMath math="Z" /> を有界な <InlineMath math="\mathcal{G}" />-可測確率変数とすると</p>
                <BlockMath math="E[ZX \mid \mathcal{G}] = Z\,E[X \mid \mathcal{G}]" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W = E[X \mid \mathcal{G}]" /> とおく。<InlineMath math="|Z| \le C" /> とすると <InlineMath math="ZW" /> は <InlineMath math="\mathcal{G}" />-可測で <InlineMath math="E|ZW| \le C\,E|W| < \infty" /> である。あとは、すべての <InlineMath math="G \in \mathcal{G}" /> について <InlineMath math="E[ZX 1_G] = E[ZW 1_G]" /> を示せばよい。</p>
                <p>(i) <InlineMath math="Z = 1_A" />（<InlineMath math="A \in \mathcal{G}" />）の場合、<InlineMath math="A \cap G \in \mathcal{G}" /> なので <InlineMath math="E[X 1_{A \cap G}] = E[W 1_{A \cap G}]" /> である。</p>
                <p>(ii) <InlineMath math="Z" /> が有限個の値をとる場合は、(i) の 1 次結合で得られる。</p>
                <p>(iii) 一般の有界な <InlineMath math="Z" /> については、<InlineMath math="Z_n = \lfloor nZ \rfloor / n" /> とおくと、<InlineMath math="Z_n" /> は <InlineMath math="\mathcal{G}" />-可測で有限個の値をとり、<InlineMath math="|Z_n - Z| \le 1/n" /> である。(ii) より <InlineMath math="E[Z_n X 1_G] = E[Z_n W 1_G]" /> であり</p>
                <BlockMath math="\big|E[Z_n X 1_G] - E[Z X 1_G]\big| \le \frac{1}{n}E|X| \to 0" />
                <p>となる。<InlineMath math="W" /> についても同様なので、<InlineMath math="n \to \infty" /> として主張が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同様の近似と単調収束定理により、<InlineMath math="ZX" /> と <InlineMath math="Z\,E[X \mid \mathcal{G}]" /> がともに可積分であれば、<InlineMath math="Z" /> が有界でなくても取り出し性は成り立ちます。次の例では、ランダムな個数の和を一般的定義で扱います。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (ランダムな個数の和の再考)">
                <p><InlineMath math="N" /> を非負整数値で <InlineMath math="E[N] < \infty" /> とし、<InlineMath math="N, X_1, X_2, \ldots" /> は独立で、<InlineMath math="X_i" /> は平均 <InlineMath math="m" /> の同じ分布に従うとする。<InlineMath math="\displaystyle S_N = \sum_{i=1}^N X_i" /> について、<InlineMath math="Nm" /> は <InlineMath math="\sigma(N)" />-可測である。<InlineMath math="\sigma(N)" /> の事象 <InlineMath math="\{N \in B\}" /> について、Example 5.1-3 と同じ計算で</p>
                <BlockMath math="\begin{aligned} E[S_N 1_{\{N \in B\}}] &= \sum_{n \in B} E[S_n 1_{\{N = n\}}] \\ &= \sum_{n \in B} nm\,P(N = n) = E[Nm\,1_{\{N \in B\}}] \end{aligned}" />
                <p>となる（項別積分は <InlineMath math="E|S_N| \le E[N]E|X_1| < \infty" /> と優収束定理による）。よって <InlineMath math="E[S_N \mid N] = Nm" /> であり、Theorem 5.3-1 (4) より <InlineMath math="E[S_N] = m\,E[N]" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最良予測としての条件付き期待値</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathcal{G}" />-可測な 2 乗可積分確率変数全体を <InlineMath math="L^2(\mathcal{G})" /> と書きます（ほとんど確実に等しいものは同一視します）。これは確率空間 <InlineMath math="(\Omega, \mathcal{G}, P)" /> の <InlineMath math="L^2" /> 空間なので、3-3 測度論 の Theorem 4.6-1 よりヒルベルト空間であり、<InlineMath math="L^2(\mathcal{F})" /> の閉部分空間です。射影定理（3-3 測度論 の Theorem 4.6-2）は、ヒルベルト空間の各元に対して、閉部分空間の中で最も近い元がただ 1 つ存在し、差がその部分空間と直交することを述べています。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-4 (直交射影と最良予測)">
                <p><InlineMath math="X \in L^2" /> とする。<InlineMath math="E[X \mid \mathcal{G}]" /> は <InlineMath math="L^2(\mathcal{G})" /> に属し、<InlineMath math="X" /> の <InlineMath math="L^2(\mathcal{G})" /> への直交射影である。すなわち、すべての <InlineMath math="V \in L^2(\mathcal{G})" /> について <InlineMath math="E\big[(X - E[X \mid \mathcal{G}])V\big] = 0" /> であり</p>
                <BlockMath math="E[(X - V)^2] \ge E\big[(X - E[X \mid \mathcal{G}])^2\big]" />
                <p>が成り立つ。等号は <InlineMath math="V = E[X \mid \mathcal{G}]" /> のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射影定理より、<InlineMath math="X - W" /> がすべての <InlineMath math="V \in L^2(\mathcal{G})" /> と直交する <InlineMath math="W \in L^2(\mathcal{G})" /> が存在する。<InlineMath math="G \in \mathcal{G}" /> なら <InlineMath math="1_G \in L^2(\mathcal{G})" /> なので、<InlineMath math="E[(X - W)1_G] = 0" />、すなわち <InlineMath math="E[X 1_G] = E[W 1_G]" /> である。<InlineMath math="W" /> は <InlineMath math="\mathcal{G}" />-可測で、2 乗可積分なので可積分である。よって <InlineMath math="W" /> は Definition 5.2-1 の 2 条件を満たし、一意性より <InlineMath math="W = E[X \mid \mathcal{G}]" /> である。</p>
                <p><InlineMath math="V \in L^2(\mathcal{G})" /> について <InlineMath math="W - V \in L^2(\mathcal{G})" /> なので、<InlineMath math="E[(X - W)(W - V)] = 0" /> である。よって</p>
                <BlockMath math="\begin{aligned} E[(X - V)^2] &= E[(X - W)^2] + E[(W - V)^2] \\ &\ge E[(X - W)^2] \end{aligned}" />
                <p>となり、等号は <InlineMath math="E[(W - V)^2] = 0" />、すなわち <InlineMath math="V = W" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                信号にノイズが加わった観測から、もとの信号を推定する問題で使ってみます。対称性をうまく使うと、計算せずに答えが得られます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (ノイズを含む観測からの推定)">
                <p><InlineMath math="X" />（信号）と <InlineMath math="N" />（ノイズ）を独立な <InlineMath math="\mathcal{N}(0, 1)" /> とし、<InlineMath math="S = X + N" /> を観測する。<InlineMath math="(X, N)" /> と <InlineMath math="(N, X)" /> は同じ結合分布をもち、<InlineMath math="S" /> は入れ替えで変わらないので、すべてのボレル集合 <InlineMath math="B" /> について <InlineMath math="E[X 1_{\{S \in B\}}] = E[N 1_{\{S \in B\}}]" /> である。よって <InlineMath math="E[X \mid S]" /> は <InlineMath math="E[N \mid S]" /> の版でもある。Theorem 5.3-1 (1)(5) より</p>
                <BlockMath math="2E[X \mid S] = E[X \mid S] + E[N \mid S] = E[S \mid S] = S" />
                <p>なので <InlineMath math="E[X \mid S] = S/2" /> である。最小 2 乗誤差は <InlineMath math="E[(X - S/2)^2] = E[(X - N)^2]/4 = 1/2" /> で、観測しない場合の誤差 <InlineMath math="E[X^2] = 1" /> の半分になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                条件付き期待値は、時間とともに増えていく情報を扱う理論の基礎にもなります。
            </p>

            <ContentBox type="remark" title="マルチンゲールとフィルタリングへ">
                <p>時刻 <InlineMath math="n" /> までの情報を <InlineMath math="\mathcal{F}_n" />（<InlineMath math="\mathcal{F}_1 \subset \mathcal{F}_2 \subset \cdots" />）とし、<InlineMath math="M_n = E[X \mid \mathcal{F}_n]" /> とおくと、タワー性より <InlineMath math="E[M_{n+1} \mid \mathcal{F}_n] = M_n" /> が成り立ちます。この性質をもつ確率過程をマルチンゲールといい、公平な賭けのモデルとしてより進んだ確率論で詳しく扱います。また、ノイズを含む観測から時々刻々と状態を推定するフィルタリング（カルマンフィルタなど）は、Example 5.3-3 の考え方を時間発展する系に広げたもので、確率過程論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「条件付き期待値の性質」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「条件付き分布」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>条件付き期待値は線形で単調であり、<InlineMath math="\mathcal{G}" />-可測な変数はそのまま、<InlineMath math="\mathcal{G}" /> と独立な変数は期待値になる。</li>
                    <li>タワー性：<InlineMath math="\mathcal{H} \subset \mathcal{G}" /> なら、条件付き期待値を重ねると小さい方の <InlineMath math="\sigma" />-加法族による条件付き期待値になる。</li>
                    <li>取り出し性：<InlineMath math="\mathcal{G}" />-可測な有界因子は外に出せる。</li>
                    <li>2 乗可積分なら、<InlineMath math="E[X \mid \mathcal{G}]" /> は <InlineMath math="L^2(\mathcal{G})" /> への直交射影であり、2 乗誤差を最小にする最良の予測である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
