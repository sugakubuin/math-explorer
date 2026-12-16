import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_5_1 } from '../figures/Figures';

export default function CompactnessInMetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                第7章で学んだ「コンパクト性」は、抽象的な開被覆を用いて定義されていました。
                距離空間においては、このコンパクト性が、§10.1 で定義した「完備性」と、本節で導入する「全有界性」という、より直感的に扱いやすい概念によって完全に特徴づけられます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全有界性の定義</h2>

            <p>
                通常の「有界（ある球に収まる）」という概念を、さらに強くしたものが全有界性です。
            </p>

            <ContentBox type="definition" title="Definition 10.5-1 (全有界性)">
                <p>
                    距離空間 <InlineMath math="X" /> が<strong>全有界 (Totally bounded)</strong> であるとは、
                    任意の <InlineMath math="\varepsilon > 0" /> に対し、半径 <InlineMath math="\varepsilon" /> の有限個の開球で <InlineMath math="X" /> を覆えることをいう。
                </p>
                <p className="mt-4">
                    この有限個の中心点の集合 <InlineMath math="\{x_1, \dots, x_n\}" /> を、 <InlineMath math="X" /> の <strong><InlineMath math="\varepsilon" />-網 (<InlineMath math="\varepsilon" />-net)</strong> と呼ぶ。
                </p>
            </ContentBox>

            <p className="mt-4">
                「有界」は単にサイズが有限であることを意味しますが、「全有界」はさらに「空間をどんなに細かく刻んでも、有限個のパーツで網羅できる」という強い密度条件を意味します。
            </p>

            <ContentBox type="example" title="Example 10.5-1 (有界だが全有界でない例)">
                <p>数列空間 <InlineMath math="\ell^2 = \{ (a_n) \mid \sum |a_n|^2 < \infty \}" />（距離 <InlineMath math="d(a, b) = (\sum |a_n - b_n|^2)^{1/2}" />）の単位閉球は有界であるが、全有界でない。標準基底ベクトル <InlineMath math="e_1, e_2, \dots" /> について、<InlineMath math="d(e_n, e_m) = \sqrt{2}" />（<InlineMath math="n \neq m" />）であるから、半径 <InlineMath math="1/2" /> の開球は <InlineMath math="e_n" /> を高々1つしか含まない。したがって、半径 <InlineMath math="1/2" /> の有限個の球では、無限個の <InlineMath math="e_n" /> を覆い尽くせない。</p>
            </ContentBox>

            <Figure label="Figure 10.5-1" caption={<><InlineMath math="\ell^2" /> の標準基底 <InlineMath math="e_1,e_2,\ldots" />。互いの距離は <InlineMath math="\sqrt{2}" /> であり、半径 <InlineMath math="1/2" /> の球は <InlineMath math="e_n" /> を高々1つしか含まない。</>}>
                <Fig10_5_1 />
            </Figure>

            <p className="leading-relaxed">全有界だが完備でない例を調べます。</p>

            <ContentBox type="example" title="Example 10.5-2 (全有界だが完備でない例)">
                <p>開区間 <InlineMath math="(0, 1)" /> は全有界である。任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="N > 1/\varepsilon" /> をとれば、<InlineMath math="k/N" />（<InlineMath math="k = 1, \dots, N - 1" />）を中心とする半径 <InlineMath math="\varepsilon" /> の有限個の開球で <InlineMath math="(0, 1)" /> を覆える。しかし、コーシー列 <InlineMath math="1/n" /> は <InlineMath math="(0, 1)" /> の中で収束しないので、<InlineMath math="(0, 1)" /> は完備でない。Theorem 10.5-1 により、<InlineMath math="(0, 1)" /> はコンパクトでない（Example 7.1-3）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離空間におけるコンパクト性の特徴づけ</h2>

            <p>
                距離空間のコンパクト性は、空間の「完全さ（完備性）」と「有限に近いサイズ（全有界性）」の 2 つに分解されます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.5-1 (距離空間のコンパクト性の同値条件)">
                <p>距離空間 <InlineMath math="X" /> に対して、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> はコンパクトである。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> は点列コンパクトである（任意の点列が収束部分列をもつ）。</p>
                <p className="mt-2">(3) <InlineMath math="X" /> は完備かつ全有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\iff" /> (2)：Theorem 7.6-1 である。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (3)：全有界性：全有界でないとすると、ある <InlineMath math="\varepsilon > 0" /> があり、有限個の半径 <InlineMath math="\varepsilon" /> の球では <InlineMath math="X" /> が覆えない。したがって、<InlineMath math="x_1" /> をとり、<InlineMath math="x_{n+1} \notin B(x_1; \varepsilon) \cup \dots \cup B(x_n; \varepsilon)" /> となる <InlineMath math="x_{n+1}" /> を順にとれる。このとき <InlineMath math="m \neq n" /> について <InlineMath math="d(x_m, x_n) \geq \varepsilon" /> であるから、<InlineMath math="\{x_n\}" /> は収束部分列をもたず、(2) に反する。完備性：<InlineMath math="\{x_n\}" /> をコーシー列とする。(2) より収束部分列 <InlineMath math="x_{n_k} \to x" /> がある。任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="N" /> を <InlineMath math="m, n \geq N \implies d(x_m, x_n) < \varepsilon/2" /> となるようにとり、<InlineMath math="n_k \geq N" />、<InlineMath math="d(x_{n_k}, x) < \varepsilon/2" /> となる <InlineMath math="k" /> をとれば、<InlineMath math="n \geq N" /> で <InlineMath math="d(x_n, x) \leq d(x_n, x_{n_k}) + d(x_{n_k}, x) < \varepsilon" /> である。よって <InlineMath math="x_n \to x" /> であり、<InlineMath math="X" /> は完備である。</p>
                <p className="mt-2">(3) <InlineMath math="\Longrightarrow" /> (2)：<InlineMath math="\{x_n\}" /> を点列とする。全有界性より、<InlineMath math="X" /> は有限個の半径 <InlineMath math="1" /> の球で覆われるから、そのうちの1つが <InlineMath math="\{x_n\}" /> の無限個の項を含む。それらの項からなる部分列 <InlineMath math="\{x^{(1)}_n\}" /> をとる。次に、<InlineMath math="X" /> を有限個の半径 <InlineMath math="1/2" /> の球で覆うと、そのうちの1つが <InlineMath math="\{x^{(1)}_n\}" /> の無限個の項を含み、部分列 <InlineMath math="\{x^{(2)}_n\}" /> がとれる。これを繰り返し、<InlineMath math="\{x^{(k)}_n\}" /> の項はすべて半径 <InlineMath math="1/k" /> の1つの球に含まれるようにする。対角線上の項 <InlineMath math="y_k = x^{(k)}_k" /> からなる点列は <InlineMath math="\{x_n\}" /> の部分列であり、<InlineMath math="j \geq k" /> ならば <InlineMath math="y_j" /> は <InlineMath math="\{x^{(k)}_n\}" /> の項であるから <InlineMath math="d(y_j, y_k) < 2/k" /> となり、コーシー列である。<InlineMath math="X" /> は完備であるから、<InlineMath math="\{y_k\}" /> は収束する。よって <InlineMath math="X" /> は点列コンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理により、ユークリッド空間における「有界閉集合がコンパクトである」というハイネ＝ボレルの定理が、実数の完備性と、有界集合の全有界性から導かれる特殊な場合であることが明確になります。
            </p>


            <p>
                全有界性を使うと、距離空間のコンパクト性を特徴づけられます。具体的に確かめます。
            </p>
            <ContentBox type="example" title="Example 10.5-3 (閉区間のコンパクト性)">
                <p>閉区間 <InlineMath math="[0, 1]" /> は、有限個の閉区間（あるいは長さ <InlineMath math="\varepsilon" /> の開球）で覆えるので全有界であり、完備である（実数の完備性）。したがって、Theorem 10.5-1 より <InlineMath math="[0, 1]" /> はコンパクトである。これは Theorem 7.5-1 の別証明を与える。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全有界性の重要性</h2>


            <p>
                コンパクト性の特徴づけで、「有界」ではなく「全有界」が必要な理由を整理します。
            </p>
            <ContentBox type="remark" title="なぜ「有界」では足りないのか">
                <p>
                    無限次元空間を扱う関数解析学において、有界性はしばしば無力です。
                    空間が「コンパクトに近い」ことを言いたい場合、距離空間の文脈では全有界性が本質的な役割を果たします。
                    例えば「アルツェラ＝アスコリの定理」などは、関数の集合がいつ全有界（＝相対コンパクト）になるかを与える重要な結果です。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「距離空間のコンパクト性と全有界性」を学びました。大切な点を次に整理します。続く §10.6 では「ベールのカテゴリー定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>全有界</strong>：どんなに小さい球を使っても、有限個で空間全体を覆い尽くせる性質。</li>
                    <li><strong>同値条件</strong>：距離空間でのコンパクト性は「完備」かつ「全有界」と完璧に一致する。</li>
                    <li><strong>解析学への恩恵</strong>：複雑な開被覆の議論を、点列の収束や有限網の議論に置き換えて考えることができる。</li>
                    <li>距離空間がコンパクトであることは、完備かつ全有界であることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
