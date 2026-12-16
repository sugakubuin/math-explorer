import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OuterMeasureAndCaratheodory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 で測度を定義しましたが、数え上げ測度のような簡単なもの以外に、具体的な測度をどう作ればよいかはまだわかりません。区間の長さのように「簡単な集合」の大きさは自然に決まりますが、それを複雑な集合に広げる手順が必要です。この節では、まずすべての部分集合に「外側からの近似値」を与える外測度を作り、その中から測度としてふるまう集合を選び出すカラテオドリの方法を学びます。最後に、有限加法族上の前測度を測度に拡張するホップの拡張定理を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外測度</h2>

            <p className="leading-relaxed">
                ある集合の大きさを、それを覆う簡単な集合の大きさの和で上から評価するという考え方は自然です。こうして得られる値は可算加法性をもつとは限りませんが、単調性と劣加法性はもちます。この2つの性質だけを抜き出したものが外測度です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (外測度)">
                <p>集合 <InlineMath math="X" /> のべき集合上の関数 <InlineMath math="\mu^*: 2^X \to [0, \infty]" /> が次の3条件を満たすとき、<InlineMath math="\mu^*" /> を<b>外測度（outer measure）</b>という。</p>
                <p>(1) <InlineMath math="\mu^*(\emptyset) = 0" /> である。</p>
                <p>(2) <InlineMath math="A \subset B" /> ならば <InlineMath math="\mu^*(A) \le \mu^*(B)" /> である（単調性）。</p>
                <p>(3) 任意の <InlineMath math="A_1, A_2, \dots \subset X" /> について次が成り立つ（可算劣加法性）。</p>
                <BlockMath math="\mu^*\Bigl(\bigcup_{n=1}^\infty A_n\Bigr) \le \sum_{n=1}^\infty \mu^*(A_n)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (有限集合上の外測度)">
                <p><InlineMath math="X = \{1, 2\}" /> とし、<InlineMath math="\mu^*(\emptyset) = 0" />、<InlineMath math="\mu^*(\{1\}) = \mu^*(\{2\}) = \mu^*(X) = 1" /> とおく。単調性は値の表から確かめられる。劣加法性については、和集合が空でなければ、少なくとも1つの <InlineMath math="A_n" /> が空でないので右辺は <InlineMath math="1" /> 以上であり、左辺は <InlineMath math="1" /> 以下である。よって <InlineMath math="\mu^*" /> は外測度である。一方</p>
                <BlockMath math="\mu^*(\{1\}) + \mu^*(\{2\}) = 2 \neq 1 = \mu^*(X)" />
                <p>であるから、互いに素な集合についても加法性が成り立たない。外測度は一般に測度ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外測度は、簡単な集合による被覆から一般的に作ることができます。この構成法は、§1.4 のルベーグ外測度にも、この節の後半のホップの拡張定理にも使います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (被覆による外測度の構成)">
                <p><InlineMath math="\mathcal{E} \subset 2^X" /> を <InlineMath math="\emptyset \in \mathcal{E}" /> を満たす集合族とし、<InlineMath math="\rho: \mathcal{E} \to [0, \infty]" /> を <InlineMath math="\rho(\emptyset) = 0" /> を満たす関数とする。<InlineMath math="A \subset X" /> について</p>
                <BlockMath math="\mu^*(A) = \inf \Bigl\{\sum_{n=1}^\infty \rho(E_n) \Bigm| E_n \in \mathcal{E},\ A \subset \bigcup_{n=1}^\infty E_n\Bigr\}" />
                <p>とおく（そのような被覆がなければ <InlineMath math="\mu^*(A) = \infty" /> とする）。このとき <InlineMath math="\mu^*" /> は外測度である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="E_n = \emptyset" /> とおくと <InlineMath math="\emptyset" /> の被覆になるので <InlineMath math="\mu^*(\emptyset) \le 0" /> であり、<InlineMath math="\mu^*(\emptyset) = 0" /> である。</p>
                <p>(2) <InlineMath math="A \subset B" /> ならば、<InlineMath math="B" /> の被覆はすべて <InlineMath math="A" /> の被覆である。下限をとる範囲が広いほど下限は小さいので <InlineMath math="\mu^*(A) \le \mu^*(B)" /> である。</p>
                <p>(3) ある <InlineMath math="n" /> で <InlineMath math="\mu^*(A_n) = \infty" /> ならば右辺は <InlineMath math="\infty" /> なので、すべて有限とする。<InlineMath math="\varepsilon > 0" /> を任意にとる。下限の定義から、各 <InlineMath math="n" /> について <InlineMath math="\displaystyle A_n \subset \bigcup_k E_{n,k}" /> となる <InlineMath math="E_{n,k} \in \mathcal{E}" /> で</p>
                <BlockMath math="\sum_{k=1}^\infty \rho(E_{n,k}) \le \mu^*(A_n) + \frac{\varepsilon}{2^n}" />
                <p>を満たすものがある。可算個の可算族 <InlineMath math="\{E_{n,k}\}_{n,k}" /> を1列に並べると <InlineMath math="\displaystyle \bigcup_n A_n" /> の被覆になるので</p>
                <BlockMath math="\begin{aligned} \mu^*\Bigl(\bigcup_n A_n\Bigr) &\le \sum_{n,k} \rho(E_{n,k}) \\ &\le \sum_n \mu^*(A_n) + \varepsilon \end{aligned}" />
                <p>である。非負項の二重級数は和の順序によらないことを使った。<InlineMath math="\varepsilon" /> は任意なので主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                最も重要な例は、区間の長さを使った被覆です。可算集合が「長さ <InlineMath math="0" />」になることが、この構成からすぐにわかります。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (区間による被覆)">
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="\mathcal{E}" /> を開区間 <InlineMath math="(a, b)" /> 全体に空集合を加えた族とし、<InlineMath math="\rho((a, b)) = b - a" /> とする。Proposition 1.3-1 で得られる外測度を <InlineMath math="\mu^*" /> とする。<InlineMath math="\mathbb{Q}" /> の元を <InlineMath math="q_1, q_2, \dots" /> と並べ、<InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="E_n = \Bigl(q_n - \frac{\varepsilon}{2^{n+1}},\ q_n + \frac{\varepsilon}{2^{n+1}}\Bigr)" />
                <p>とおくと、<InlineMath math="\mathbb{Q} \subset \bigcup E_n" /> であり、<InlineMath math="\sum \rho(E_n) = \sum \varepsilon/2^n = \varepsilon" /> である。よって <InlineMath math="\mu^*(\mathbb{Q}) \le \varepsilon" /> がすべての <InlineMath math="\varepsilon > 0" /> で成り立ち、<InlineMath math="\mu^*(\mathbb{Q}) = 0" /> である。この外測度は §1.4 でルベーグ外測度として詳しく調べる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カラテオドリの可測条件</h2>

            <p className="leading-relaxed">
                外測度は加法性をもたないので、そのままでは測度になりません。そこで、加法性がうまく働く集合だけを選び出します。カラテオドリ（1914年）の発想は、集合 <InlineMath math="A" /> を「切り口」として使い、どんな集合 <InlineMath math="E" /> を <InlineMath math="A" /> の内側と外側に切り分けても外測度が保存されるとき、<InlineMath math="A" /> を可測と呼ぶというものです。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (カラテオドリ可測)">
                <p><InlineMath math="\mu^*" /> を <InlineMath math="X" /> 上の外測度とする。集合 <InlineMath math="A \subset X" /> が、すべての <InlineMath math="E \subset X" /> について</p>
                <BlockMath math="\mu^*(E) = \mu^*(E \cap A) + \mu^*(E \cap A^c)" />
                <p>を満たすとき、<InlineMath math="A" /> は <InlineMath math="\mu^*" /> について<b>カラテオドリ可測（Carathéodory measurable）</b>、あるいは単に<b><InlineMath math="\mu^*" />-可測</b>であるという。<InlineMath math="\mu^*" />-可測な集合全体を <InlineMath math="\mathcal{M}(\mu^*)" /> と書く。集合 <InlineMath math="E" /> を<b>試験集合</b>と呼ぶ。劣加法性から不等号 <InlineMath math="\le" /> は常に成り立つので、可測性を示すには <InlineMath math="\mu^*(E) < \infty" /> となる <InlineMath math="E" /> について <InlineMath math="\ge" /> を示せばよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (可測性の判定)">
                <p>Example 1.3-1 の外測度で、<InlineMath math="A = \{1\}" /> を試験集合 <InlineMath math="E = X" /> で調べると</p>
                <BlockMath math="\mu^*(X \cap A) + \mu^*(X \cap A^c) = \mu^*(\{1\}) + \mu^*(\{2\}) = 2" />
                <p>であり、<InlineMath math="\mu^*(X) = 1" /> と一致しない。よって <InlineMath math="\{1\}" /> は可測でなく、同様に <InlineMath math="\{2\}" /> も可測でない。<InlineMath math="A = \emptyset" /> や <InlineMath math="A = X" /> では、右辺の一方が <InlineMath math="\mu^*(\emptyset) = 0" />、他方が <InlineMath math="\mu^*(E)" /> となるので等式が成り立つ。したがって <InlineMath math="\mathcal{M}(\mu^*) = \{\emptyset, X\}" /> であり、その上で <InlineMath math="\mu^*" /> は測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この選び方が正しいことを保証するのが、次のカラテオドリの定理です。可測な集合は <InlineMath math="\sigma" />-加法族をなし、その上で外測度は可算加法的になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (カラテオドリの定理)">
                <p><InlineMath math="\mu^*" /> を <InlineMath math="X" /> 上の外測度とする。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="\mathcal{M}(\mu^*)" /> は <InlineMath math="\sigma" />-加法族である。</p>
                <p>(2) <InlineMath math="\mu^*" /> を <InlineMath math="\mathcal{M}(\mu^*)" /> に制限したものは測度である。</p>
                <p>(3) <InlineMath math="\mu^*(N) = 0" /> となる集合 <InlineMath math="N" /> はすべて <InlineMath math="\mathcal{M}(\mu^*)" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{M} = \mathcal{M}(\mu^*)" /> と書く。</p>
                <p><b>Step 1（補集合と零集合）</b>：可測条件は <InlineMath math="A" /> と <InlineMath math="A^c" /> について対称なので、<InlineMath math="A \in \mathcal{M}" /> ならば <InlineMath math="A^c \in \mathcal{M}" /> である。<InlineMath math="\emptyset" /> と <InlineMath math="X" /> は可測である。<InlineMath math="\mu^*(N) = 0" /> ならば、単調性から <InlineMath math="\mu^*(E \cap N) = 0" /> であり</p>
                <BlockMath math="\mu^*(E \cap N) + \mu^*(E \cap N^c) \le 0 + \mu^*(E)" />
                <p>となるので <InlineMath math="N \in \mathcal{M}" /> である。これで (3) が示された。</p>
                <p><b>Step 2（有限和）</b>：<InlineMath math="A, B \in \mathcal{M}" /> とし、<InlineMath math="E \subset X" /> をとる。<InlineMath math="A" /> の可測性を試験集合 <InlineMath math="E" /> に、<InlineMath math="B" /> の可測性を試験集合 <InlineMath math="E \cap A^c" /> に使うと</p>
                <BlockMath math="\begin{aligned} \mu^*(E) &= \mu^*(E \cap A) + \mu^*(E \cap A^c) \\ &= \mu^*(E \cap A) + \mu^*(E \cap A^c \cap B) \\ &\quad + \mu^*(E \cap A^c \cap B^c) \end{aligned}" />
                <p>となる。<InlineMath math="E \cap (A \cup B) = (E \cap A) \cup (E \cap A^c \cap B)" /> であるから、劣加法性より最初の2項の和は <InlineMath math="\mu^*(E \cap (A \cup B))" /> 以上であり、第3項は <InlineMath math="\mu^*(E \cap (A \cup B)^c)" /> である。よって</p>
                <BlockMath math="\mu^*(E) \ge \mu^*(E \cap (A \cup B)) + \mu^*(E \cap (A \cup B)^c)" />
                <p>となり <InlineMath math="A \cup B \in \mathcal{M}" /> である。したがって <InlineMath math="\mathcal{M}" /> は有限加法族である。</p>
                <p><b>Step 3（有限個の互いに素な和の加法性）</b>：<InlineMath math="A_1, \dots, A_n \in \mathcal{M}" /> が互いに素で <InlineMath math="B_n = A_1 \cup \dots \cup A_n" /> とするとき、任意の <InlineMath math="E" /> について</p>
                <BlockMath math="\mu^*(E \cap B_n) = \sum_{k=1}^n \mu^*(E \cap A_k)" />
                <p>を帰納法で示す。<InlineMath math="n = 1" /> は明らかである。<InlineMath math="A_n" /> の可測性を試験集合 <InlineMath math="E \cap B_n" /> に使うと、<InlineMath math="B_n \cap A_n = A_n" />、<InlineMath math="B_n \cap A_n^c = B_{n-1}" /> より</p>
                <BlockMath math="\mu^*(E \cap B_n) = \mu^*(E \cap A_n) + \mu^*(E \cap B_{n-1})" />
                <p>となり、帰納法の仮定から主張が従う。</p>
                <p><b>Step 4（可算和と可算加法性）</b>：<InlineMath math="A_1, A_2, \dots \in \mathcal{M}" /> が互いに素で <InlineMath math="A = \bigcup A_k" /> とする。<InlineMath math="B_n \in \mathcal{M}" />（Step 2）と <InlineMath math="B_n^c \supset A^c" />、Step 3 より、任意の <InlineMath math="E" /> について</p>
                <BlockMath math="\begin{aligned} \mu^*(E) &= \mu^*(E \cap B_n) + \mu^*(E \cap B_n^c) \\ &\ge \sum_{k=1}^n \mu^*(E \cap A_k) + \mu^*(E \cap A^c) \end{aligned}" />
                <p>である。<InlineMath math="n \to \infty" /> とし、劣加法性を使うと</p>
                <BlockMath math="\begin{aligned} \mu^*(E) &\ge \sum_{k=1}^\infty \mu^*(E \cap A_k) + \mu^*(E \cap A^c) \\ &\ge \mu^*(E \cap A) + \mu^*(E \cap A^c) \end{aligned}" />
                <p>となり、<InlineMath math="A \in \mathcal{M}" /> である。さらに <InlineMath math="E = A" /> とおくと <InlineMath math="\mu^*(A) \ge \sum \mu^*(A_k)" /> となり、劣加法性による逆向きの不等式と合わせて <InlineMath math="\mu^*(A) = \sum \mu^*(A_k)" /> を得る。</p>
                <p>互いに素とは限らない <InlineMath math="A_k \in \mathcal{M}" /> については、<InlineMath math="A'_k = A_k \setminus (A_1 \cup \dots \cup A_{k-1})" /> は Step 2 より <InlineMath math="\mathcal{M}" /> に属し、互いに素で和集合が等しい。よって <InlineMath math="\bigcup A_k \in \mathcal{M}" /> であり、(1) が示された。(2) は Step 4 の等式と <InlineMath math="\mu^*(\emptyset) = 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) は、外測度 <InlineMath math="0" /> の集合が自動的に可測になることを述べています。§1.4 でルベーグ測度の「完備性」として改めて取り上げます。Example 1.3-2 の外測度で確認しておきます。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-4 (外測度 <InlineMath math="0" /> の集合の可測性)</span>}>
                <p>Example 1.3-2 の外測度 <InlineMath math="\mu^*" /> について <InlineMath math="\mu^*(\mathbb{Q}) = 0" /> であったから、Theorem 1.3-1 (3) より <InlineMath math="\mathbb{Q} \in \mathcal{M}(\mu^*)" /> である。さらに、単調性から <InlineMath math="\mathbb{Q}" /> の任意の部分集合 <InlineMath math="S" /> も <InlineMath math="\mu^*(S) = 0" /> を満たすので可測である。実際、試験集合 <InlineMath math="E" /> について <InlineMath math="\mu^*(E \cap \mathbb{Q}) + \mu^*(E \setminus \mathbb{Q}) = 0 + \mu^*(E \setminus \mathbb{Q}) \le \mu^*(E)" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップの拡張定理</h2>

            <p className="leading-relaxed">
                測度を作る典型的な場面では、有限加法族の上に「測度らしい」関数がすでに与えられています。たとえば半開区間の有限和（Example 1.1-1）には長さの和が自然に定まります。この関数を <InlineMath math="\sigma" />-加法族全体に広げるのが目標です。そのために必要な条件を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-3 (前測度)">
                <p><InlineMath math="\mathcal{A}_0" /> を <InlineMath math="X" /> 上の有限加法族とする。関数 <InlineMath math="\mu_0: \mathcal{A}_0 \to [0, \infty]" /> が次の2条件を満たすとき、<InlineMath math="\mu_0" /> を<b>前測度（premeasure）</b>という。</p>
                <p>(1) <InlineMath math="\mu_0(\emptyset) = 0" /> である。</p>
                <p>(2) 互いに素な <InlineMath math="A_1, A_2, \dots \in \mathcal{A}_0" /> で <InlineMath math="\bigcup A_n \in \mathcal{A}_0" /> となるものについて、<InlineMath math="\mu_0(\bigcup A_n) = \sum \mu_0(A_n)" /> である。</p>
                <p>Proposition 1.2-1 と同じ議論で、前測度は <InlineMath math="\mathcal{A}_0" /> 上で有限加法的かつ単調である。<InlineMath math="X = \bigcup X_n" />、<InlineMath math="X_n \in \mathcal{A}_0" />、<InlineMath math="\mu_0(X_n) < \infty" /> となるとき、<InlineMath math="\mu_0" /> は <InlineMath math="\sigma" />-有限であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-5 (有限集合上の前測度)">
                <p><InlineMath math="X" /> が有限集合ならば、<InlineMath math="\mathcal{A}_0" /> 上の有限加法的な関数はすべて前測度である。互いに素な列 <InlineMath math="A_1, A_2, \dots" /> のうち空でないものは高々 <InlineMath math="|X|" /> 個なので、可算加法性は有限加法性に帰着するからである。たとえば <InlineMath math="X = \{1, 2, 3\}" />、<InlineMath math="\mathcal{A}_0 = \{\emptyset, \{1\}, \{2, 3\}, X\}" /> 上で</p>
                <BlockMath math="\mu_0(\{1\}) = 1, \quad \mu_0(\{2, 3\}) = 2, \quad \mu_0(X) = 3" />
                <p>と定めると、<InlineMath math="\mu_0(X) = \mu_0(\{1\}) + \mu_0(\{2, 3\})" /> が成り立ち、<InlineMath math="\mu_0" /> は前測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                前測度から Proposition 1.3-1 で外測度を作り、カラテオドリの定理（Theorem 1.3-1）を適用すると、測度への拡張が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (ホップの拡張定理)">
                <p><InlineMath math="\mu_0" /> を有限加法族 <InlineMath math="\mathcal{A}_0" /> 上の前測度とする。このとき <InlineMath math="(X, \sigma(\mathcal{A}_0))" /> 上の測度 <InlineMath math="\mu" /> で、<InlineMath math="\mathcal{A}_0" /> 上で <InlineMath math="\mu = \mu_0" /> となるものが存在する。さらに <InlineMath math="\mu_0" /> が <InlineMath math="\sigma" />-有限ならば、そのような <InlineMath math="\mu" /> はただ一つである。この定理は<b>カラテオドリの拡張定理</b>、<b>ハーン＝コルモゴロフの拡張定理</b>とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{E} = \mathcal{A}_0" />、<InlineMath math="\rho = \mu_0" /> として Proposition 1.3-1 の外測度 <InlineMath math="\mu^*" /> を作る。</p>
                <p><b>Step 1（<InlineMath math="\mathcal{A}_0" /> 上で <InlineMath math="\mu^* = \mu_0" />）</b>：<InlineMath math="A \in \mathcal{A}_0" /> とする。<InlineMath math="A" /> 自身と空集合の列は <InlineMath math="A" /> の被覆なので <InlineMath math="\mu^*(A) \le \mu_0(A)" /> である。逆に <InlineMath math="A \subset \bigcup E_n" />、<InlineMath math="E_n \in \mathcal{A}_0" /> とし、</p>
                <BlockMath math="B_n = A \cap E_n \setminus (E_1 \cup \dots \cup E_{n-1})" />
                <p>とおく。<InlineMath math="B_n \in \mathcal{A}_0" /> は互いに素で、和集合は <InlineMath math="A \in \mathcal{A}_0" /> である。前測度の条件 (2) と単調性より</p>
                <BlockMath math="\mu_0(A) = \sum_n \mu_0(B_n) \le \sum_n \mu_0(E_n)" />
                <p>である。被覆について下限をとれば <InlineMath math="\mu_0(A) \le \mu^*(A)" /> となる。</p>
                <p><b>Step 2（<InlineMath math="\mathcal{A}_0" /> の元は <InlineMath math="\mu^*" />-可測）</b>：<InlineMath math="A \in \mathcal{A}_0" />、<InlineMath math="E \subset X" />、<InlineMath math="\mu^*(E) < \infty" /> とし、<InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="E \subset \bigcup E_n" />、<InlineMath math="E_n \in \mathcal{A}_0" />、<InlineMath math="\sum \mu_0(E_n) \le \mu^*(E) + \varepsilon" /> となる被覆をとる。<InlineMath math="\{E_n \cap A\}" /> と <InlineMath math="\{E_n \cap A^c\}" /> はそれぞれ <InlineMath math="E \cap A" /> と <InlineMath math="E \cap A^c" /> の <InlineMath math="\mathcal{A}_0" /> による被覆なので、有限加法性より</p>
                <BlockMath math="\begin{aligned} &\mu^*(E \cap A) + \mu^*(E \cap A^c) \\ &\quad \le \sum_n \bigl(\mu_0(E_n \cap A) + \mu_0(E_n \cap A^c)\bigr) \\ &\quad = \sum_n \mu_0(E_n) \le \mu^*(E) + \varepsilon \end{aligned}" />
                <p>である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="A" /> は <InlineMath math="\mu^*" />-可測である。</p>
                <p><b>Step 3（存在）</b>：Theorem 1.3-1 より <InlineMath math="\mathcal{M}(\mu^*)" /> は <InlineMath math="\mathcal{A}_0" /> を含む <InlineMath math="\sigma" />-加法族なので、<InlineMath math="\sigma(\mathcal{A}_0) \subset \mathcal{M}(\mu^*)" /> である。<InlineMath math="\mu" /> を <InlineMath math="\mu^*" /> の <InlineMath math="\sigma(\mathcal{A}_0)" /> への制限とすれば測度であり、Step 1 より <InlineMath math="\mathcal{A}_0" /> 上で <InlineMath math="\mu_0" /> と一致する。</p>
                <p><b>Step 4（一意性）</b>：<InlineMath math="\mu_0" /> が <InlineMath math="\sigma" />-有限であるとし、<InlineMath math="X_n \in \mathcal{A}_0" />、<InlineMath math="\mu_0(X_n) < \infty" />、<InlineMath math="\bigcup X_n = X" /> とする。<InlineMath math="P_n = X_1 \cup \dots \cup X_n" /> は <InlineMath math="\mathcal{A}_0" /> の元の増大列で、<InlineMath math="\mu_0(P_n) < \infty" /> である。有限加法族は共通部分で閉じているので <InlineMath math="\pi" /> 系である。<InlineMath math="\mu" /> と別の拡張 <InlineMath math="\nu" /> は <InlineMath math="\mathcal{A}_0" /> 上で一致するので、Theorem 1.2-2 より <InlineMath math="\sigma(\mathcal{A}_0)" /> 上で一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理を使うと、「区間に値を指定するだけで測度が作れる」ようになります。単調増加関数から測度を作る例を見ておきます。
            </p>

            <ContentBox type="example" title="Example 1.3-6 (ルベーグ＝スティルチェス測度の予告)">
                <p><InlineMath math="F: \mathbb{R} \to \mathbb{R}" /> を単調増加な右連続関数とし、Example 1.1-1 の有限加法族 <InlineMath math="\mathcal{A}_0" /> 上で、互いに素な半開区間の和に対して <InlineMath math="\mu_0((a, b]) = F(b) - F(a)" /> の和を与える（<InlineMath math="F(\pm\infty)" /> は極限とする）。これが前測度であることが示されれば、ホップの拡張定理から <InlineMath math="\mathcal{B}(\mathbb{R})" /> 上の測度 <InlineMath math="\mu_F" /> が得られる。これを<b>ルベーグ＝スティルチェス測度（Lebesgue–Stieltjes measure）</b>という。</p>
                <p>具体例として、<InlineMath math="x < 0" /> で <InlineMath math="F(x) = 0" />、<InlineMath math="x \ge 0" /> で <InlineMath math="F(x) = 1" /> とする（右連続である）。<InlineMath math="(a, b]" /> について <InlineMath math="F(b) - F(a)" /> は <InlineMath math="a < 0 \le b" /> のとき <InlineMath math="1" />、それ以外は <InlineMath math="0" /> であり、<InlineMath math="\mu_0(A) = \delta_0(A)" />（<InlineMath math="0 \in A" /> のとき <InlineMath math="1" />）となる。ディラック測度の制限なので前測度であり、拡張は <InlineMath math="\delta_0" /> である。一方、<InlineMath math="x \le 0" /> で <InlineMath math="0" />、<InlineMath math="x > 0" /> で <InlineMath math="1" /> とする左連続な <InlineMath math="F" /> を使うと、すべての <InlineMath math="n" /> で <InlineMath math="\mu_0((0, 1/n]) = 1" /> となる。<InlineMath math="(0, 1/n]" /> の共通部分は空集合なので、拡張された測度があれば上からの連続性（Theorem 1.2-1）と矛盾し、<InlineMath math="\mu_0" /> は前測度になりえない。右連続性はこのために必要である。<InlineMath math="F(x) = x" /> の場合がルベーグ測度であり、§1.4 で直接構成する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外測度という回り道をする理由を、ここで振り返っておきます。
            </p>

            <ContentBox type="remark" title="なぜ外測度を経由するのか">
                <p>理想を言えば、<InlineMath math="\mathbb{R}" /> のすべての部分集合に、平行移動で変わらず可算加法的な「長さ」を与えたいところです。しかし §1.5 で示すように（ヴィタリの定理）、それは不可能です。外測度はすべての部分集合に値を与える代わりに加法性を手放し、カラテオドリの条件で加法性が保たれる集合だけを選び出します。この「まず全部に上からの評価を与え、良い集合を選別する」という手順は、ルベーグ測度だけでなく、幾何学的測度論のハウスドルフ測度の構成にも共通しています。直積測度も、可測長方形の有限和全体（§5.1）の上の前測度にホップの拡張定理を適用して構成できます（§5.2 では、切り口の測度の積分による別の構成を用います）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「外測度と可測性」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「ルベーグ測度の構成」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外測度は、べき集合全体で定義された単調・可算劣加法的な関数であり、簡単な集合による被覆から作れる。</li>
                    <li>任意の試験集合を外測度を保って切り分ける集合を、カラテオドリ可測という。</li>
                    <li>カラテオドリ可測な集合全体は <InlineMath math="\sigma" />-加法族をなし、その上で外測度は測度になる。外測度 <InlineMath math="0" /> の集合は可測である。</li>
                    <li>有限加法族上の前測度は、生成される <InlineMath math="\sigma" />-加法族上の測度に拡張でき、<InlineMath math="\sigma" />-有限ならば拡張は一意である（ホップの拡張定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
