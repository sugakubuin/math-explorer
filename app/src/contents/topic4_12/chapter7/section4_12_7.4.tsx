import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ArtinRees() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">部分加群の位相を考えるとき、2 つの方法があります。部分加群自身のイデアルの冪を使う方法と、もとの加群の位相を制限する方法です。</p>

            <p className="leading-relaxed">ネーター環の上では、この 2 つは一致します。これがアルティン＝リースの補題で、完備化の完全性のもとになります。以下、<InlineMath math="A" /> はネーター環です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アルティン＝リースの補題</h2>

            <p className="leading-relaxed">証明の工夫は、イデアルのすべての冪をまとめて 1 つの環にすることです。<InlineMath math="A" /> の部分環ではありませんが、<InlineMath math="A[t]" /> の部分環を使います。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (リース環)">
                <p><InlineMath math="\displaystyle R(I) = \bigoplus_{n \geq 0} I^n t^n \subset A[t]" /> を<b>リース環</b>という。<InlineMath math="I" /> フィルトレーション <InlineMath math="(M_n)" /> に対して、<InlineMath math="\displaystyle M^* = \bigoplus_{n \geq 0} M_n t^n" /> は <InlineMath math="R(I)" /> 加群である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (多項式環のリース環)">
                <p><InlineMath math="A = k[x, y]" />、<InlineMath math="I = (x, y)" /> とすると <InlineMath math="R(I) = A[x t, y t]" /> で、<InlineMath math="k[x, y, u, v]/(x v - y u)" /> に同型である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="I" /> の生成元 <InlineMath math="a_1, \ldots, a_r" /> について <InlineMath math="R(I) = A[a_1 t, \ldots, a_r t]" /> なので、ヒルベルトの基底定理により <InlineMath math="R(I)" /> はネーター環です。</p>

            <p className="leading-relaxed">そこで、フィルトレーションの安定性を、この環の上の加群の有限生成性に言い換えます。</p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (安定性と有限生成性)">
                <p><InlineMath math="M_n" /> がすべて有限生成とする。<InlineMath math="(M_n)" /> が安定であることと、<InlineMath math="M^*" /> が有限生成 <InlineMath math="R(I)" /> 加群であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>安定になる番号を <InlineMath math="n_0" /> とすると、<InlineMath math="M^*" /> は次数 <InlineMath math="n_0" /> 以下の部分の生成元で生成される。逆に、生成元の次数が <InlineMath math="n_0" /> 以下なら、<InlineMath math="n \geq n_0" /> で <InlineMath math="\displaystyle M_{n+1} = \sum_{k \leq n_0} I^{n+1-k} M_k = I M_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この言い換えから、補題がただちに出ます。有限生成加群の部分加群は有限生成、というネーター性をリース環の上で使うだけです。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (アルティン＝リース)">
                <p><InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="N" /> を部分加群、<InlineMath math="(M_n)" /> を安定な <InlineMath math="I" /> フィルトレーションとする。このとき <InlineMath math="(N \cap M_n)" /> も安定である。特に、ある <InlineMath math="c" /> があって、<InlineMath math="n \geq c" /> で次が成り立つ。</p>
                <BlockMath math="I^n M \cap N = I^{n-c} (I^c M \cap N)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle N^* = \bigoplus (N \cap M_n) t^n" /> は <InlineMath math="M^*" /> の部分加群で、<InlineMath math="M^*" /> は有限生成、<InlineMath math="R(I)" /> はネーター環なので、<InlineMath math="N^*" /> は有限生成である。Lemma 7.4-1 により安定である。後半は <InlineMath math="M_n = I^n M" /> とした場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題の結果、<InlineMath math="N" /> の <InlineMath math="I" /> 進位相は、<InlineMath math="M" /> の <InlineMath math="I" /> 進位相の部分位相になります。整数環で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-2 (整数環の場合)">
                <p><InlineMath math="M = \mathbb{Z}" />、<InlineMath math="N = 4 \mathbb{Z}" />、<InlineMath math="I = (2)" /> とすると <InlineMath math="I^n M \cap N = 2^n \mathbb{Z}" />（<InlineMath math="n \geq 2" />）で、<InlineMath math="I^{n-2} N = 2^n \mathbb{Z}" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クルルの交叉定理</h2>

            <ContentBox type="theorem" title="Theorem 7.4-2 (クルルの交叉定理)">
                <p><InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="\displaystyle N = \bigcap_{n} I^n M" /> とする。このとき <InlineMath math="I N = N" /> で、ある <InlineMath math="a \in I" /> で <InlineMath math="(1 + a) N = 0" /> となる。特に <InlineMath math="I" /> がすべての極大イデアルに含まれるか、<InlineMath math="A" /> が整域で <InlineMath math="M = A" />、<InlineMath math="I \neq A" /> なら、<InlineMath math="N = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.4-1 により、十分大きい <InlineMath math="n" /> で <InlineMath math="N = I^n M \cap N = I^{n-c}(I^c M \cap N) = I^{n-c} N \subset I N" /> である。Lemma 2.1-1 を恒等写像に使うと <InlineMath math="(1 + a) N = 0" /> となる。最初の場合は <InlineMath math="1 + a" /> が単元で、後の場合は <InlineMath math="1 + a \neq 0" /> なので、整域では <InlineMath math="N = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の帰結として、すべての冪に共通する部分が消える場合があります。ただし、整域や局所環の仮定は外せません。</p>

            <ContentBox type="example" title="Example 7.4-3 (共通部分が零でない場合)">
                <p>前節の例の <InlineMath math="A = k \times k" />、<InlineMath math="I = (1, 0)" /> では <InlineMath math="\displaystyle \bigcap I^n = I" /> である。<InlineMath math="a = (-1, 0) \in I" /> とすると <InlineMath math="(1 + a) I = 0" /> で、定理と合う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備化の完全性</h2>

            <ContentBox type="theorem" title="Theorem 7.4-3 (完備化の完全性)">
                <p><InlineMath math="0 \to M' \to M \to M'' \to 0" /> が有限生成 <InlineMath math="A" /> 加群の完全列ならば、<InlineMath math="I" /> 進完備化の列 <InlineMath math="0 \to \hat{M}' \to \hat{M} \to \hat{M}'' \to 0" /> も完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \to M'/(M' \cap I^n M) \to M/I^n M \to M''/I^n M'' \to 0" /> は完全である。Theorem 7.4-1 により、<InlineMath math="M' \cap I^n M" /> による極限は <InlineMath math="\hat{M}'" /> である。極限の左完全性は明らかである。全射性は、<InlineMath math="y = (y_n)" /> の持ち上げ <InlineMath math="x_n" /> を順に選び、<InlineMath math="x_{n+1}" /> の候補との差が <InlineMath math="M'" /> の元の像であることを使って補正する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、有限生成加群の完備化を、テンソル積で表せます。その結果、完備化は完全列を保ちます。</p>

            <ContentBox type="corollary" title="Corollary 7.4-1 (完備化とテンソル積)">
                <p>有限生成 <InlineMath math="A" /> 加群 <InlineMath math="M" /> に対して <InlineMath math="\hat{A} \otimes_A M \cong \hat{M}" /> である。また <InlineMath math="\hat{A}" /> は <InlineMath math="A" /> 上平坦で、<InlineMath math="I" /> がすべての極大イデアルに含まれるなら忠実平坦である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>表示 <InlineMath math="A^m \to A^n \to M \to 0" /> の両方の列（テンソルと完備化）は右完全で、<InlineMath math="A^n" /> では一致するので、<InlineMath math="M" /> でも一致する。イデアル <InlineMath math="J" /> に対して <InlineMath math="J \otimes \hat{A} \cong \hat{J} \to \hat{A}" /> は Theorem 7.4-3 により単射なので、Theorem 6.3-1 により平坦である。<InlineMath math="I \subset \mathfrak{m}" /> なら <InlineMath math="\hat{A}/\mathfrak{m} \hat{A} \cong A/\mathfrak{m} \neq 0" /> で、Theorem 6.4-1 により忠実平坦である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、完備化したネーター環もネーター環であることを示します。完備化で環が大きくなっても、有限性は失われません。</p>

            <ContentBox type="theorem" title="Theorem 7.4-4 (完備化のネーター性)">
                <p><InlineMath math="A" /> をネーター環とすると、<InlineMath math="I" /> 進完備化 <InlineMath math="\hat{A}" /> はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = (a_1, \ldots, a_r)" /> とする。<InlineMath math="x_i \mapsto a_i" /> により、収束する和で <InlineMath math="A[[x_1, \ldots, x_r]] \to \hat{A}" /> が定まる。<InlineMath math="y \in \hat{A}" /> に対し、<InlineMath math="r_n \in I^n \hat{A}" /> なら <InlineMath math="\displaystyle r_n = \sum_{|\alpha| = n} a^{\alpha} u_{\alpha}" /> と書け、<InlineMath math="u_{\alpha} \equiv c_{\alpha} \pmod{I \hat{A}}" />（<InlineMath math="c_{\alpha} \in A" />）をとると、<InlineMath math="\displaystyle r_n - \sum c_{\alpha} a^{\alpha} \in I^{n+1} \hat{A}" /> である。これを繰り返すと <InlineMath math="y" /> は級数の値になり、全射である。Theorem 1.2-4 を繰り返し使うと <InlineMath math="A[[x_1, \ldots, x_r]]" /> はネーター環なので、<InlineMath math="\hat{A}" /> もそうである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完備化は、ネーター環の局所的な性質を調べる強力な道具です。多項式環では分解できない式が、完備化すると分解できることがあります。</p>

            <ContentBox type="example" title="Example 7.4-4 (結節点の分解)">
                <p>標数が <InlineMath math="2" /> でない体で、<InlineMath math="A = k[x, y]/(y^2 - x^2(1 + x))" /> の原点での完備化では、ヘンゼルの補題により <InlineMath math="u^2 = 1 + x" /> となる <InlineMath math="u \in k[[x]]" /> があり、次の分解ができる。</p>
                <BlockMath math="y^2 - x^2 (1 + x) = (y - x u)(y + x u)" />
                <p className="mt-2"><InlineMath math="A" /> は整域だが、完備化は整域でない。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、完備化では局所的な枝の構造が見えます。幾何学的な意味を補足します。</p>

            <ContentBox type="remark" title="解析的な同型">
                <p>2 点の局所環の完備化が同型であれば、解析的に同じ型の特異点と考えます。結節点の完備化は、2 本の直線の交点の完備化と同型です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、位相と完備化を調べました。次の章では、環の大きさを測る次元の理論に進みます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アルティン＝リースの補題により、部分加群の <InlineMath math="I" /> 進位相は制限された位相と一致する。</li>
                    <li>クルルの交叉定理により、局所環や整域では <InlineMath math="\displaystyle \bigcap I^n = 0" /> である。</li>
                    <li>ネーター環の完備化は完全で、完備化環は平坦かつネーター環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
