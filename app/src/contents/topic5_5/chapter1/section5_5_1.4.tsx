import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertSpaceValuedRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の 3 つの節で、ガウス測度とウィーナー過程を導入しました。確率的偏微分方程式の解は、ヒルベルト空間 <InlineMath math="H" /> に値をとる確率変数や確率過程です。そのような対象について、期待値、条件付き期待値、マルチンゲールを、実数値の場合と同じ感覚で使えるようにするのが、この節の目的です。</p>

            <p className="leading-relaxed">実数値の場合との違いは、可測性の確かめ方と、期待値の定義にあります。<InlineMath math="H" /> は無限次元なので、「各成分が確率変数」であることと、「<InlineMath math="H" /> 値の写像として可測」であることの関係を、確かめておく必要があります。また、期待値は、内積を通して定義します。以下、<InlineMath math="H" /> を可分な実ヒルベルト空間とし、完全正規直交系を <InlineMath math="(e_k)" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可測性と <InlineMath math="L^p(\Omega; H)" /></h2>

            <ContentBox type="definition" title={<span>Definition 1.4-1 (<InlineMath math="H" /> 値確率変数と <InlineMath math="L^p(\Omega; H)" />)</span>}>
                <p>写像 <InlineMath math="X : \Omega \to H" /> が、<InlineMath math="\mathcal{F}" /> と <InlineMath math="H" /> のボレル集合族に関して可測であるとき、<InlineMath math="X" /> を <b><InlineMath math="H" /> 値確率変数</b>という。<InlineMath math="1 \le p < \infty" /> に対し、<InlineMath math="E\|X\|^p < \infty" /> を満たす <InlineMath math="H" /> 値確率変数の全体を、ほとんど確実に等しいものを同一視して、<InlineMath math="L^p(\Omega; H)" /> と書き、<InlineMath math="\|X\|_{L^p} = (E\|X\|^p)^{1/p}" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-1 (<InlineMath math="\ell^2" /> 値確率変数)</span>}>
                <p><InlineMath math="(\xi_k)" /> を独立な標準正規分布の列とし、<InlineMath math="H = \ell^2" /> とする。<InlineMath math="X = (\xi_k/k)_k" /> は、<InlineMath math="\displaystyle E\|X\|^2 = \displaystyle\sum_k 1/k^2 = \pi^2/6 \approx 1.645" /> なので、<InlineMath math="X \in L^2(\Omega; \ell^2)" /> である。</p>
                <p>一方 <InlineMath math="Y = (\xi_k)_k" /> は、大数の法則により <InlineMath math="\displaystyle\sum_k\xi_k^2 = \infty" /> がほとんど確実に成り立つので、<InlineMath math="\ell^2" /> に値をとらず、<InlineMath math="H" /> 値確率変数ではない。Example 1.1-4 の標準ガウス円柱測度は、この <InlineMath math="Y" /> の分布にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="H" /> 値の可測性は、成分ごとの可測性で確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (可測性の同値条件)">
                <p><InlineMath math="X : \Omega \to H" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="X" /> は <InlineMath math="H" /> 値確率変数である。</p>
                <p>(2) すべての <InlineMath math="h \in H" /> について、<InlineMath math="\langle X, h \rangle" /> は実数値の確率変数である。</p>
                <p>(3) 有限個の値しかとらない可測な写像（単純関数）の列 <InlineMath math="(X_n)" /> で、<InlineMath math="\|X_n - X\| \to 0" /> が各 <InlineMath math="\omega" /> で成り立つものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2) は、<InlineMath math="x \mapsto \langle x, h \rangle" /> が連続なことから従う。</p>
                <p>(2) ⇒ (1)：<InlineMath math="\displaystyle \|x - a\|^2 = \displaystyle\sum_k\langle x - a, e_k \rangle^2" /> は、可測な関数 <InlineMath math="x \mapsto \langle x, e_k \rangle" /> の和なので、<InlineMath math="\|X - a\|" /> は可測である。したがって、開球の逆像は可測である。<InlineMath math="H" /> は可分で、開集合は可算個の開球の和なので、(1) が従う。</p>
                <p>(1) ⇒ (3)：<InlineMath math="(a_j)_{j \ge 1}" /> を <InlineMath math="H" /> の稠密な可算部分集合とする。各 <InlineMath math="n" /> と <InlineMath math="\omega" /> について、<InlineMath math="\|X(\omega) - a_j\|" />（<InlineMath math="j \le n" />）を最小にする最小の <InlineMath math="j" /> をとり、<InlineMath math="X_n(\omega) = a_j" /> とおく。<InlineMath math="X_n" /> は可測な単純関数で、<InlineMath math="\displaystyle\min_{j \le n}\|X(\omega) - a_j\| \to 0" /> により、<InlineMath math="\|X_n - X\| \to 0" /> である。</p>
                <p>(3) ⇒ (1)：可測な写像の各点での極限は可測である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">期待値</h2>

            <p className="leading-relaxed">期待値は、実数値の場合の線形性を保つように、内積を通して定義します。</p>

            <ContentBox type="definition" title={<span>Definition 1.4-2 (<InlineMath math="H" /> 値確率変数の期待値)</span>}>
                <p><InlineMath math="X \in L^1(\Omega; H)" /> に対し、すべての <InlineMath math="h \in H" /> について、次を満たす <InlineMath math="E X \in H" /> を、<InlineMath math="X" /> の<b>期待値</b>（ボホナー積分）という。</p>
                <BlockMath math="\langle E X, h \rangle = E\langle X, h \rangle" />
                <p>このような <InlineMath math="E X" /> は、<InlineMath math="h \mapsto E\langle X, h \rangle" /> が <InlineMath math="|E\langle X, h \rangle| \le \|h\|\,E\|X\|" /> を満たす有界線形汎関数なので、リースの表現定理により、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (ガウス測度の期待値と 2 乗平均)">
                <p><InlineMath math="X \sim N(m, Q)" /> とすると、Theorem 1.1-1 により <InlineMath math="E X = m" /> で、<InlineMath math="E\|X\|^2 = E\|X - m\|^2 + \|m\|^2 = \mathrm{Tr}\,Q + \|m\|^2" /> である。例えば <InlineMath math="H = \ell^2" />、<InlineMath math="m = e_1" />、<InlineMath math="\lambda_k = 1/k^2" /> のとき、<InlineMath math="E\|X\|^2 = \pi^2/6 + 1 \approx 2.645" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">実数値の期待値と同じ形の基本性質が、成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (期待値の基本性質)">
                <p><InlineMath math="X \in L^1(\Omega; H)" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\|E X\| \le E\|X\|" /> である。</p>
                <p>(2) <InlineMath math="T : H \to H'" /> が有界線形作用素ならば、<InlineMath math="E[TX] = T\,E[X]" /> である。</p>
                <p>(3) <InlineMath math="X_n \to X" /> がほとんど確実に成り立ち、<InlineMath math="\|X_n\| \le Y" />、<InlineMath math="Y \in L^1(\Omega)" /> ならば、<InlineMath math="E X_n \to E X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="h = E X" /> とおくと、<InlineMath math="\|E X\|^2 = E\langle X, E X \rangle \le E\|X\|\,\|E X\|" /> である。両辺を <InlineMath math="\|E X\|" /> で割ればよい。</p>
                <p>(2) 任意の <InlineMath math="g \in H'" /> について、<InlineMath math="\langle T\,E X, g \rangle = \langle E X, T^*g \rangle = E\langle X, T^*g \rangle = E\langle TX, g \rangle" /> である。</p>
                <p>(3) (1) により、<InlineMath math="\|E X_n - E X\| \le E\|X_n - X\|" /> である。右辺は、<InlineMath math="\|X_n - X\| \le 2Y" /> なので、実数値のルベーグの優収束定理により 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">期待値が使えるようになったので、<InlineMath math="L^p(\Omega; H)" /> が、実数値の場合と同様に完備であることを示します。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.4-1 (<InlineMath math="L^p(\Omega; H)" /> の完備性)</span>}>
                <p><InlineMath math="1 \le p < \infty" /> について、<InlineMath math="L^p(\Omega; H)" /> はバナッハ空間である。特に <InlineMath math="p = 2" /> のとき、<InlineMath math="\langle X, Y \rangle_{L^2} = E\langle X, Y \rangle_H" /> を内積とするヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(X_n)" /> を、<InlineMath math="L^p" /> のコーシー列とする。部分列を選んで、<InlineMath math="\|X_{n_{j+1}} - X_{n_j}\|_{L^p} < 2^{-j}" /> とできる。ミンコフスキーの不等式と単調収束定理により、<InlineMath math="\displaystyle\Bigl\|\sum_j\|X_{n_{j+1}} - X_{n_j}\|\Bigr\|_{L^p} < \infty" /> なので、<InlineMath math="\displaystyle\sum_j\|X_{n_{j+1}} - X_{n_j}\|_H < \infty" /> がほとんど確実に成り立つ。<InlineMath math="H" /> は完備なので、<InlineMath math="X_{n_j}" /> は、ほとんど確実に <InlineMath math="H" /> 内で収束し、極限を <InlineMath math="X" /> とおく。ファトゥの補題により、<InlineMath math="\displaystyle E\|X_n - X\|^p \le \displaystyle\liminf_j E\|X_n - X_{n_j}\|^p" /> で、これは <InlineMath math="n" /> が大きいとき小さい。したがって、<InlineMath math="X_n \to X" /> が <InlineMath math="L^p" /> で成り立つ。内積についての主張は、<InlineMath math="E\langle X, Y \rangle_H" /> が、<InlineMath math="L^2" /> ノルムを与える双線形形式であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 1.4-1 の結論を確かめてみましょう。次の例（部分和の収束）です。</p>

            <ContentBox type="example" title="Example 1.4-3 (部分和の収束)">
                <p><InlineMath math="\displaystyle X_n = \displaystyle\sum_{k \le n}\xi_k e_k/k" /> は、<InlineMath math="m < n" /> のとき、<InlineMath math="\displaystyle \|X_n - X_m\|_{L^2}^2 = \displaystyle\sum_{m < k \le n}1/k^2" /> である。これは、<InlineMath math="m, n \to \infty" /> で 0 に収束するので、<InlineMath math="(X_n)" /> は <InlineMath math="L^2(\Omega; \ell^2)" /> のコーシー列で、Theorem 1.4-1 により、極限 <InlineMath math="X" /> が存在する。<InlineMath math="X" /> は Example 1.4-1 の <InlineMath math="X" /> と同じものである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件付き期待値とマルチンゲール</h2>

            <p className="leading-relaxed">条件付き期待値は、ヒルベルト空間 <InlineMath math="L^2(\Omega; H)" /> の中での直交射影として定義します。これで、存在と基本性質を、実数値の場合に帰着できます。</p>

            <ContentBox type="definition" title="Definition 1.4-3 (条件付き期待値)">
                <p><InlineMath math="\mathcal{G} \subset \mathcal{F}" /> を<InlineMath math="\sigma" />加法族とする。<InlineMath math="L^2(\Omega, \mathcal{G}, P; H)" /> は、<InlineMath math="L^2(\Omega; H)" /> の閉部分空間である。<InlineMath math="X \in L^2(\Omega; H)" /> の、この部分空間への直交射影を、<InlineMath math="X" /> の <InlineMath math="\mathcal{G}" /> に関する<b>条件付き期待値</b>といい、<InlineMath math="E[X \mid \mathcal{G}]" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (有限個の座標への条件付け)">
                <p><InlineMath math="\displaystyle X = \displaystyle\sum_k\xi_k e_k/k" /> とし、<InlineMath math="\mathcal{G}_n = \sigma(\xi_1, \ldots, \xi_n)" /> とする。<InlineMath math="\xi_k" />（<InlineMath math="k > n" />）は <InlineMath math="\mathcal{G}_n" /> と独立で平均 0 なので、<InlineMath math="\displaystyle E[X \mid \mathcal{G}_n] = \displaystyle\sum_{k \le n}\xi_k e_k/k" /> で、<InlineMath math="\displaystyle E\|X - E[X \mid \mathcal{G}_n]\|^2 = \displaystyle\sum_{k > n}1/k^2" /> である。<InlineMath math="n = 10" /> のとき、これは <InlineMath math="\pi^2/6 - 1.5498 \approx 0.0952" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例に見られる性質を、一般の形で述べます。次が Proposition 1.4-3（条件付き期待値の性質）です。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (条件付き期待値の性質)">
                <p><InlineMath math="X \in L^2(\Omega; H)" /> について、次が成り立つ。</p>
                <p>(1) すべての <InlineMath math="h \in H" /> について、<InlineMath math="\langle E[X \mid \mathcal{G}], h \rangle = E[\langle X, h \rangle \mid \mathcal{G}]" /> がほとんど確実に成り立つ。</p>
                <p>(2) <InlineMath math="\|E[X \mid \mathcal{G}]\| \le E[\|X\| \mid \mathcal{G}]" /> がほとんど確実に成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="Z = E[X \mid \mathcal{G}]" /> とおく。<InlineMath math="Z" /> は <InlineMath math="\mathcal{G}" /> 可測で、<InlineMath math="\langle Z, h \rangle" /> も <InlineMath math="\mathcal{G}" /> 可測である。<InlineMath math="A \in \mathcal{G}" /> について、<InlineMath math="\mathbf{1}_A h \in L^2(\Omega, \mathcal{G}, P; H)" /> は、射影の定義から <InlineMath math="X - Z" /> と直交するので、<InlineMath math="E[\langle X - Z, h \rangle \mathbf{1}_A] = 0" /> である。つまり、<InlineMath math="E[\langle Z, h \rangle \mathbf{1}_A] = E[\langle X, h \rangle \mathbf{1}_A]" /> で、<InlineMath math="\langle Z, h \rangle = E[\langle X, h \rangle \mid \mathcal{G}]" /> である。</p>
                <p>(2) <InlineMath math="\|h\| \le 1" /> のとき、(1) から <InlineMath math="\langle Z, h \rangle = E[\langle X, h \rangle \mid \mathcal{G}] \le E[\|X\| \mid \mathcal{G}]" /> である。単位球の可算な稠密部分集合にわたって上限をとると、<InlineMath math="\|Z\| \le E[\|X\| \mid \mathcal{G}]" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、<InlineMath math="H" /> 値のマルチンゲールを定義し、実数値の場合の基本的な評価を引き継げます。</p>

            <ContentBox type="definition" title={<span>Definition 1.4-4 (<InlineMath math="H" /> 値マルチンゲール)</span>}>
                <p><InlineMath math="(\mathcal{F}_t)" /> に適合する <InlineMath math="H" /> 値の過程 <InlineMath math="M = (M_t)" /> が、すべての <InlineMath math="t" /> で <InlineMath math="M_t \in L^2(\Omega; H)" /> であり、<InlineMath math="s \le t" /> について <InlineMath math="E[M_t \mid \mathcal{F}_s] = M_s" /> を満たすとき、<b>(<InlineMath math="H" /> 値の) 二乗可積分マルチンゲール</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-5 (ウィーナー過程)">
                <p>Proposition 1.3-1 により、Q-ウィーナー過程 <InlineMath math="W" /> は、<InlineMath math="U" /> 値の二乗可積分マルチンゲールである。実際、<InlineMath math="E[W(t) \mid \mathcal{F}_s] = W(s) + E[W(t) - W(s)] = W(s)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の背後にある一般的な結果を、Proposition 1.4-4（ノルムの劣マルチンゲール性とドゥーブの不等式）として述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-4 (ノルムの劣マルチンゲール性とドゥーブの不等式)">
                <p><InlineMath math="M" /> を、<InlineMath math="H" /> 値で道が連続な二乗可積分マルチンゲールとする。このとき、<InlineMath math="\|M_t\|" /> は劣マルチンゲールで、<InlineMath math="p > 1" /> について、<InlineMath math="E\|M_T\|^p < \infty" /> ならば、次が成り立つ。</p>
                <BlockMath math="E\sup_{t \le T}\|M_t\|^p \le \Bigl(\frac{p}{p - 1}\Bigr)^p E\|M_T\|^p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.4-3 (2) により、<InlineMath math="\|M_s\| = \|E[M_t \mid \mathcal{F}_s]\| \le E[\|M_t\| \mid \mathcal{F}_s]" /> で、<InlineMath math="\|M_t\|" /> は劣マルチンゲールである。これに、実数値の劣マルチンゲールに対するドゥーブの不等式（4-19 確率過程論 の Theorem 2.2-2）を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">例を通して、不等式の値を確かめます。</p>

            <ContentBox type="example" title="Example 1.4-6 (ドゥーブの不等式の評価)">
                <p>Example 1.1-3 のブラウン運動の共分散作用素 <InlineMath math="Q" />（<InlineMath math="L^2(0, 1)" /> 上、<InlineMath math="\mathrm{Tr}\,Q = 1/2" />）に対する Q-ウィーナー過程を <InlineMath math="W" /> とする。<InlineMath math="p = 2" /> のとき、次が成り立つ。</p>
                <BlockMath math="E\sup_{t \le 1}\|W(t)\|^2 \le 4\,E\|W(1)\|^2 = 4\cdot\frac{1}{2} = 2" />
                <p>右辺の <InlineMath math="2" /> は上界で、<InlineMath math="E\|W(1)\|^2 = 1/2" /> の 4 倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、実数値の場合との違いを、1 つ補足します。</p>

            <ContentBox type="remark" title="条件付き期待値の定義域と一般の可積分性">
                <p>ここでは、条件付き期待値を <InlineMath math="L^2(\Omega; H)" /> の元に対して定義しました。確率積分や伊藤の公式で必要になるのは、主に二乗可積分な場合なので、これで足ります。<InlineMath math="L^1(\Omega; H)" /> の元に対する条件付き期待値は、<InlineMath math="X \mathbf{1}_{\|X\| \le n}" /> を <InlineMath math="L^2" /> の元で近似して、極限をとることで定義できます。性質 (1)、(2) は、そのまま成り立ちます。</p>
                <p><InlineMath math="H" /> が有限次元でないとき、可測性の同値条件（Proposition 1.4-1）は、<InlineMath math="H" /> が可分であることに本質的に依存します。非可分な空間では、「各成分が可測」でも、「<InlineMath math="H" /> 値として可測」とは限りません。以下では、特にことわらない限り、ヒルベルト空間は可分とします。</p>
            </ContentBox>

            <p className="leading-relaxed">「条件付き期待値の定義域と一般の可積分性」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可分なヒルベルト空間 <InlineMath math="H" /> に対し、<InlineMath math="H" /> 値確率変数は、すべての <InlineMath math="\langle X, h \rangle" /> が可測であることと同値で、単純関数の極限として書ける。</li>
                    <li>期待値は <InlineMath math="\langle E X, h \rangle = E\langle X, h \rangle" /> で定まり、<InlineMath math="\|E X\| \le E\|X\|" />、<InlineMath math="E[TX] = T\,E[X]" />、優収束定理が成り立つ。</li>
                    <li><InlineMath math="L^p(\Omega; H)" /> はバナッハ空間で、<InlineMath math="p = 2" /> のときヒルベルト空間である。</li>
                    <li>条件付き期待値は、<InlineMath math="L^2(\Omega; H)" /> の直交射影で、<InlineMath math="\langle E[X \mid \mathcal{G}], h \rangle = E[\langle X, h \rangle \mid \mathcal{G}]" />、<InlineMath math="\|E[X \mid \mathcal{G}]\| \le E[\|X\| \mid \mathcal{G}]" /> を満たす。</li>
                    <li><InlineMath math="H" /> 値マルチンゲールのノルムは劣マルチンゲールで、ドゥーブの不等式 <InlineMath math="E\sup\|M_t\|^p \le (p/(p-1))^pE\|M_T\|^p" /> が成り立つ。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
