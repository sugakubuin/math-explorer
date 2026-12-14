import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function RiemannMappingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面の単連結領域は、どれほど複雑な形をしていても、全平面でない限り単位円板と双正則です。このリーマンの写像定理を、前節の正規族を使って完全に証明します。</p>

            <p className="leading-relaxed">証明は本トピック前半の総合演習のような形をしています。自己同型、平方根の分枝、正規族という、これまでの道具がすべて登場します。先に一意性を確かめ、続いて存在を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円板、半平面、多角形の内部など、単連結な領域の形はさまざまです。それらがすべて複素解析の目で見れば同じものだというのは、驚くべき主張です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張と一意性</h2>

            <ContentBox type="theorem" title="Theorem 4.4-1 (リーマンの写像定理)">
                <p><InlineMath math="D \ne \mathbb{C}" /> を単連結領域、<InlineMath math="a \in D" /> とする。双正則写像 <InlineMath math="f : D \to \mathbb{D}" /> で</p>
                <BlockMath math="f(a) = 0, \quad f'(a) > 0" />
                <p>を満たすものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性を示す。<InlineMath math="f, g" /> が条件を満たせば、<InlineMath math="h = g \circ f^{-1}" /> は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> の元で <InlineMath math="h(0) = 0" />、<InlineMath math="h'(0) > 0" /> である。シュワルツの補題を <InlineMath math="h" /> と <InlineMath math="h^{-1}" /> に適用すると <InlineMath math="|h(w)| = |w|" /> なので <InlineMath math="h(w) = e^{i\theta}w" /> であり、<InlineMath math="h'(0) > 0" /> より <InlineMath math="h" /> は恒等写像である。存在は以下の3つの補題で示し、Theorem 4.4-2 で完結する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">全平面を除く理由は明らかです。<InlineMath math="\mathbb{C}" /> から <InlineMath math="\mathbb{D}" /> への正則写像は、リウヴィルの定理より定数です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一意性は、円板の自己同型がわかっていることから簡単に従いました。難しいのは存在の方です。3つの段階に分けて進めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">存在の証明</h2>
            <p className="leading-relaxed">単射な写像の族 <InlineMath math="\mathcal{F} = \{f \in \mathcal{O}(D) : f \text{ は単射}, f(D) \subset \mathbb{D}, f(a) = 0\}" /> を考えます。目標は、この族の中で <InlineMath math="|f'(a)|" /> が最大のものが求める写像であることです。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (族が空でないこと)">
                <p><InlineMath math="\mathcal{F}" /> は空でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b \notin D" /> をとる。<InlineMath math="z - b" /> は単連結領域 <InlineMath math="D" /> で零点をもたないので、<InlineMath math="q(z)^2 = z - b" /> となる <InlineMath math="q \in \mathcal{O}(D)" /> がある（Corollary 2.1-2）。<InlineMath math="q(z_1) = \pm q(z_2)" /> なら2乗して <InlineMath math="z_1 = z_2" /> だから、<InlineMath math="q" /> は単射で、<InlineMath math="w \in q(D)" /> ならば <InlineMath math="-w \notin q(D)" /> である。<InlineMath math="q(D)" /> はある円板 <InlineMath math="|w - w_0| < r" /> を含むので、<InlineMath math="|q(z) + w_0| \ge r" /> である。よって <InlineMath math="k(z) = r/(2(q(z) + w_0))" /> は単射で <InlineMath math="|k| \le 1/2" /> となる。<InlineMath math="\mathbb{D}" /> の自己同型を合成して <InlineMath math="a" /> の値を <InlineMath math="0" /> にすれば <InlineMath math="\mathcal{F}" /> の元を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、最大値が実現されることを示します。ここでモンテルの定理を使います。</p>

            <ContentBox type="lemma" title="Lemma 4.4-2 (最大化関数の存在)">
                <p><InlineMath math="|f'(a)|" /> を <InlineMath math="\mathcal{F}" /> 上で最大にする <InlineMath math="f \in \mathcal{F}" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M = \sup_{\mathcal{F}} |f'(a)|" /> とする。単射性より <InlineMath math="M > 0" /> で、コーシーの評価より <InlineMath math="M < \infty" /> である。<InlineMath math="|f_n'(a)| \to M" /> となる列をとる。<InlineMath math="\mathcal{F}" /> は一様有界なので Theorem 4.3-3 より部分列が <InlineMath math="f" /> に広義一様収束し、Theorem 4.3-1 より <InlineMath math="|f'(a)| = M > 0" />、<InlineMath math="f(a) = 0" /> である。<InlineMath math="f" /> は定数でないので Corollary 4.3-1 より単射である。<InlineMath math="|f| \le 1" /> と開写像定理より <InlineMath math="f(D) \subset \mathbb{D}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、全射でなければ微分係数をさらに大きくできることを示します。平方根を使うこの手法はケーベによるものです。</p>

            <ContentBox type="lemma" title="Lemma 4.4-3 (全射でなければ増大できる)">
                <p><InlineMath math="f \in \mathcal{F}" /> が <InlineMath math="\mathbb{D}" /> への全射でなければ、<InlineMath math="|g'(a)| > |f'(a)|" /> となる <InlineMath math="g \in \mathcal{F}" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b \in \mathbb{D} \setminus f(D)" /> をとり、<InlineMath math="\varphi_c(w) = (w - c)/(1 - \overline{c}w)" /> とおく。<InlineMath math="\varphi_b \circ f" /> は零点をもたないので、平方根 <InlineMath math="h" /> がとれる。<InlineMath math="h" /> は単射で <InlineMath math="|h| < 1" /> である。<InlineMath math="c = h(a)" /> とし、<InlineMath math="g = \varphi_c \circ h" /> とすると <InlineMath math="g \in \mathcal{F}" /> である。<InlineMath math="s(w) = w^2" /> として</p>
                <BlockMath math="f = \Phi \circ g, \quad \Phi = \varphi_b^{-1} \circ s \circ \varphi_c^{-1}" />
                <p>が成り立つ。<InlineMath math="\Phi" /> は <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への正則写像で <InlineMath math="\Phi(0) = 0" /> であり、<InlineMath math="s" /> のために単射でない。よって回転ではなく、シュワルツの補題より <InlineMath math="|\Phi'(0)| < 1" /> である。したがって <InlineMath math="|f'(a)| = |\Phi'(0)|\,|g'(a)| < |g'(a)|" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの補題をまとめます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (写像の存在)">
                <p>Theorem 4.4-1 の条件を満たす双正則写像が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.4-1 と Lemma 4.4-2 より最大化関数 <InlineMath math="f \in \mathcal{F}" /> がある。Lemma 4.4-3 の対偶より <InlineMath math="f" /> は <InlineMath math="\mathbb{D}" /> への全射である。単射でもあるから双正則である。<InlineMath math="e^{-i\arg f'(a)}" /> を掛ければ <InlineMath math="f'(a) > 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">存在は証明できましたが、写像の具体的な形がわかるのは特別な領域だけです。</p>

            <ContentBox type="example" title="Example 4.4-1 (切れ目の入った平面)">
                <p><InlineMath math="D = \mathbb{C} \setminus (-\infty, 0]" />、<InlineMath math="a = 1" /> とする。<InlineMath math="\sqrt{z}" /> は <InlineMath math="D" /> を右半平面に写し、<InlineMath math="w \mapsto (w-1)/(w+1)" /> は右半平面を <InlineMath math="\mathbb{D}" /> に写す。合成</p>
                <BlockMath math="f(z) = \frac{\sqrt{z} - 1}{\sqrt{z} + 1}" />
                <p>は <InlineMath math="f(1) = 0" />、<InlineMath math="f'(1) = 1/4 > 0" /> を満たすので、定理の写像である。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>切れ目の入った平面から単位円板への写像。</>}>
                <Fig4_4_1 />
            </Figure>
            <p className="leading-relaxed">位相的な帰結も大切です。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (単連結領域の同相類)">
                <p>平面の単連結領域は、すべて単位円板に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D \ne \mathbb{C}" /> なら Theorem 4.4-1 より双正則、とくに同相である。<InlineMath math="D = \mathbb{C}" /> は <InlineMath math="z \mapsto z/(1+|z|)" /> により <InlineMath math="\mathbb{D}" /> に同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="リーマンの議論と厳密化">
                <p>リーマンは1851年に、ある積分を最小にする関数の存在（ディリクレの原理）を使ってこの定理を示しました。しかし最小値が存在することの保証がなく、ワイエルシュトラスの批判を受けました。正規族を使う本節の証明は、フェイエールとリース、カラテオドリ、ケーベらによって20世紀初頭に整えられたものです。ディリクレの原理自体も、後にヒルベルトによって正当化されました。</p>
            </ContentBox>
            <p className="leading-relaxed">証明の構造は、よい性質をもつ写像の族を考え、ある量を最大にするものを選ぶというものでした。存在を示すためのこの方法は、解析学のさまざまな場面で現れます。具体的な写像の形は、次節以降で調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全平面でない単連結領域は単位円板に双正則で、正規化すれば写像は一意である（Theorem 4.4-1）。</li>
                    <li>存在は、<InlineMath math="|f'(a)|" /> を最大にする単射を正規族から取り出して示す（Lemma 4.4-2、Lemma 4.4-3）。</li>
                    <li>平面の単連結領域はすべて円板に同相である（Corollary 4.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
