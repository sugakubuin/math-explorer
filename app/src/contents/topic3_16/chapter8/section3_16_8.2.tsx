import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfAbelianCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、アーベル圏の代表例を確かめます。公理のどれが欠けると何が起きるかを、反例を通して理解することも目的です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加群の圏</h2>
            <p className="leading-relaxed">アーベル圏の定義の手本は、加群の圏です。実際に公理を確かめます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (加群の圏はアーベル圏)">
                <p>環 <InlineMath math="R" /> に対し、左 <InlineMath math="R" /> 加群の圏 <InlineMath math="R\text{-}\mathbf{Mod}" /> はアーベル圏である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>準同型の和 <InlineMath math="(f + g)(x) = f(x) + g(x)" /> により各 hom 集合はアーベル群になり、合成は双加法的である。零加群は零対象、直和 <InlineMath math="M \oplus N" /> は標準的な射により双積である。核と余核は Example 8.1-3 のとおりである。</p>
                <p><InlineMath math="m \colon M \to N" /> がモノ射とする。<InlineMath math="m" /> の核の包含 <InlineMath math="i" /> は <InlineMath math="m i = 0 = m 0" /> を満たすので <InlineMath math="i = 0" /> となり、<InlineMath math="m" /> は単射である。よって <InlineMath math="m" /> は、射影 <InlineMath math="N \to N / m(M)" /> の核である。<InlineMath math="e \colon M \to N" /> がエピ射とする。射影 <InlineMath math="q \colon N \to N / e(M)" /> は <InlineMath math="q e = 0" /> を満たすので <InlineMath math="q = 0" /> となり、<InlineMath math="e" /> は全射である。第一同型定理により、<InlineMath math="e" /> は <InlineMath math="\mathrm{Ker}\, e \to M" /> の余核である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="R = \mathbb{Z}" /> とすると <InlineMath math="\mathbf{Ab}" />、<InlineMath math="R = k" /> とすると <InlineMath math="\mathbf{Vect}_k" /> がアーベル圏であることがわかります。</p>

            <ContentBox type="example" title="Example 8.2-1 (有限生成加群)">
                <p><InlineMath math="R" /> がネーター環ならば、有限生成 <InlineMath math="R" /> 加群の圏はアーベル圏である。有限生成加群の部分加群も有限生成なので（3-9 環論）、核がこの圏の中にとれる。商と直和は常に有限生成である。有限アーベル群の圏も、同じ理由でアーベル圏である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アーベル圏でない例</h2>
            <p className="leading-relaxed">次の例は、核と余核があっても、公理 (2) が成り立たないことがあることを示します。</p>

            <ContentBox type="example" title="Example 8.2-2 (有限生成自由アーベル群の圏)">
                <p><InlineMath math="\mathbb{Z}^n" />（<InlineMath math="n \geq 0" />）と準同型の圏は加法圏であり、核と余核をもつ。核は通常の核（自由アーベル群の部分群は自由）、余核は通常の余核をねじれ部分群で割ったものである。2倍写像 <InlineMath math="d \colon \mathbb{Z} \to \mathbb{Z}" /> を考える。この圏の射 <InlineMath math="g \colon \mathbb{Z} \to \mathbb{Z}^n" /> が <InlineMath math="g d = 0" /> を満たすと、<InlineMath math="2 g(1) = 0" /> より <InlineMath math="g = 0" /> である。よって <InlineMath math="d" /> の余核は <InlineMath math="0" /> で、<InlineMath math="d" /> はエピ射である。<InlineMath math="d" /> はモノ射でもあるが、同型射ではない。Theorem 8.1-1 (1) により、この圏はアーベル圏でない。</p>
            </ContentBox>
            <p className="leading-relaxed">群の圏では、射の和そのものが定義できません。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (群の圏は前加法圏でない)">
                <p><InlineMath math="\mathbf{Grp}" /> の hom 集合にどのようにアーベル群の構造を入れても、前加法圏にはならない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前加法圏になるとすると、<InlineMath math="\mathbf{Grp}" /> には直積があるので、Proposition 8.1-1 により、直積 <InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> は包含 <InlineMath math="i_1, i_2" /> により余積にもなる。一方、<InlineMath math="\mathbf{Grp}" /> の余積は自由積 <InlineMath math="\mathbb{Z} \ast \mathbb{Z}" /> である。余積は同型を除き一意なので <InlineMath math="\mathbb{Z} \times \mathbb{Z} \cong \mathbb{Z} \ast \mathbb{Z}" /> となる。左辺はアーベル群で右辺はそうでないので、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">新しいアーベル圏の作り方</h2>
            <p className="leading-relaxed">アーベル圏から、別のアーベル圏を作ることができます。まず、定義の条件は双対で入れ替わるだけなので、アーベル圏の反対圏はアーベル圏です。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (関手圏はアーベル圏)">
                <p><InlineMath math="\mathcal{J}" /> を小圏、<InlineMath math="\mathcal{A}" /> をアーベル圏とする。関手圏 <InlineMath math="[\mathcal{J}, \mathcal{A}]" /> はアーベル圏である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\theta + \tau)_j = \theta_j + \tau_j" /> は自然であり、前加法圏になる。零対象と双積は、各 <InlineMath math="j" /> の値をとることで作れる。</p>
                <p><InlineMath math="\theta \colon F \Rightarrow G" /> の核を作る。<InlineMath math="k_j \colon K_j \to Fj" /> を <InlineMath math="\theta_j" /> の核とする。<InlineMath math="\alpha \colon j \to j'" /> に対し <InlineMath math="\theta_{j'}\, F\alpha\, k_j = G\alpha\, \theta_j\, k_j = 0" /> なので、<InlineMath math="F\alpha\, k_j = k_{j'}\, K\alpha" /> となる <InlineMath math="K\alpha" /> がただ1つある。一意性により <InlineMath math="K" /> は関手、<InlineMath math="k" /> は自然変換である。<InlineMath math="\theta x = 0" /> を満たす自然変換 <InlineMath math="x" /> は各成分で <InlineMath math="x_j = k_j u_j" /> と分解でき、<InlineMath math="k_{j'}" /> がモノ射なので <InlineMath math="u" /> は自然である。余核も同様に作れる。</p>
                <p><InlineMath math="\theta" /> がモノ射とする。核 <InlineMath math="k" /> は <InlineMath math="\theta k = 0" /> を満たすので <InlineMath math="k = 0" />、よって各 <InlineMath math="\theta_j" /> はモノ射である。Lemma 8.1-1 により各 <InlineMath math="\theta_j" /> はその余核の核であり、核は成分ごとに計算されるので、<InlineMath math="\theta" /> は余核の核である。エピ射も双対である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、多くの圏がアーベル圏であることがわかります。</p>

            <ContentBox type="example" title="Example 8.2-3 (射の圏と群の表現)">
                <p><InlineMath math="\mathcal{A} = \mathbf{Vect}_k" /> とする。<InlineMath math="[\mathbf{2}, \mathcal{A}]" /> は線形写像を対象とする圏で、アーベル圏である。群 <InlineMath math="G" /> について <InlineMath math="[\mathbf{B}G, \mathcal{A}]" /> は <InlineMath math="G" /> の <InlineMath math="k" /> 上の表現の圏であり、これもアーベル圏である。部分表現と商表現が、核と余核になる。</p>
            </ContentBox>
            <p className="leading-relaxed">幾何学では、関手圏に近いが性質の異なるアーベル圏も現れます。</p>

            <ContentBox type="remark" title="層の圏">
                <p>位相空間の上の層の全体は、アーベル群に値をとる場合、アーベル圏になります。層の圏では、エピ射であっても、各開集合の上で全射とは限りません。これは前層の関手圏と違う点で、そのずれを測るのが層のコホモロジーです。詳しくは 5-15 代数幾何II で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、アーベル圏で完全系列を定義し、蛇の補題を示します。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>加群の圏はアーベル圏である。</li>
                    <li>有限生成自由アーベル群の圏は加法圏だが、アーベル圏でない。</li>
                    <li>群の圏は前加法圏にならない。</li>
                    <li>アーベル圏の反対圏と、アーベル圏に値をとる関手圏はアーベル圏である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
