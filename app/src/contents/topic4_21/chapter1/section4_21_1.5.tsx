import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421d } from '../figures/Figures';

export default function ChurchTuringThesis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでに、性格の異なる3つの定義を導入しました。関数の組み立て規則による定義、テープを持つ機械による定義、箱の中の数を操作する機械による定義です。この節では、3つが同じ関数の類を定めることを確認し、その事実が何を意味するかを考えます。</p>

            <p className="leading-relaxed">結果は1行で書けます。それでも重要なのは、「計算できる」という日常の言葉に、定義の選び方によらない数学的な中身があることを示すからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算モデルの同値性</h2>

            <p className="leading-relaxed">前の2節で示したことを組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (同値性定理)">
                <p>部分関数 <InlineMath math="f" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は部分再帰的である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> はレジスタ機械で計算できる。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> はチューリング計算可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)、(2) から (3) は前々節の定理である。(3) から (1) は、クリーネの標準形定理の系による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>3つの計算モデルの間の模倣。矢印は、始点の関数を終点の方法で計算できることを表す</>}>
                <Fig421d />
            </Figure>

            <ContentBox type="example" title="Example 1.5-1 (モデルを移り歩く)">
                <p>加法は、原始再帰の式、前々節のレジスタ機械の4命令、区切りを埋めるチューリング機械、の3通りで表せた。どれを出発点にしても、定理の構成をたどれば他の2つが機械的に得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">このほかにも、チャーチのラムダ計算、ポストの書き換え系、現代のプログラミング言語（記憶容量に上限を置かないもの）など、多くのモデルが同じ類を定めることが知られています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テーゼと計算できない関数</h2>

            <p className="leading-relaxed">直感的な意味で手順が与えられる関数と、数学的に定義した部分再帰関数との関係は、証明できる定理ではありません。一方は日常の概念だからです。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (計算可能性のテーゼ)">
                <p>直感的な意味でアルゴリズムによって計算できる部分関数は、部分再帰関数に一致する、という主張を<b>チャーチ＝チューリングのテーゼ</b>（Church-Turing thesis、チャーチの提唱）という。これは数学の定理ではなく、定義の適切さに関する主張である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-2 (テーゼの使い方)">
                <p>「<InlineMath math="x" /> の約数を小さい順に調べて個数を数える」という手順の説明があれば、それを計算する番号 <InlineMath math="e" /> が存在すると結論してよい。こうした議論は記述を短くするための省略で、必要なら原始再帰の式に書き直せる。この本でも、以後は手順の説明で部分再帰性を示すことがある。</p>
            </ContentBox>

            <p className="leading-relaxed">テーゼを受け入れると、「どの部分再帰関数でもない」という定理は、「どんなアルゴリズムでも計算できない」と読めます。そのような関数は、実は大多数を占めます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (計算できない関数の存在)">
                <p>再帰的でない全域関数 <InlineMath math="f : \mathbb{N} \to \{ 0, 1 \}" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分再帰関数はすべて番号をもつので、高々可算個しかない。一方、<InlineMath math="\mathbb{N}" /> から <InlineMath math="\{ 0, 1 \}" /> への写像の全体は非可算である。よって番号をもたない写像がある。具体的には、<InlineMath math="\varphi_x(x)" /> が定義されて <InlineMath math="0" /> なら <InlineMath math="f(x) = 1" />、それ以外なら <InlineMath math="f(x) = 0" /> とする。<InlineMath math="f = \varphi_e" /> とすると <InlineMath math="f(e)" /> は定義されるが、定義から <InlineMath math="f(e) \neq \varphi_e(e)" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対角線を使う構成は、次の例のように表として見ると分かりやすくなります。</p>

            <ContentBox type="example" title="Example 1.5-3 (対角線の値を調べる)">
                <p>番号 <InlineMath math="0, 1, 2, \dots" /> の関数を行に並べ、第 <InlineMath math="x" /> 行 第 <InlineMath math="x" /> 列の値 <InlineMath math="\varphi_x(x)" /> に注目する。<InlineMath math="f" /> は各行と対角線上の位置で必ず食い違うので、一覧のどの行にも現れない。ただし <InlineMath math="f" /> を計算するには <InlineMath math="\varphi_x(x)" /> が定義されないことを見抜く必要があり、そこがアルゴリズムにできない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例が指し示す問題、つまり「計算が止まるかどうか」の判定が、次の章の出発点になります。</p>

            <ContentBox type="remark" title="テーゼと物理的な計算">
                <p>テーゼは、計算できるかどうかについての主張で、速さについては何も述べていません。量子計算機は、ある種の問題を速く解ける可能性がありますが、計算できる関数の類は広げないことが知られています。計算の手間を問題にするのは計算量の理論で、別の分野になります。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの定義が一致するという事実が、以後の議論で「計算できる」を安心して使う根拠になります。</p>

            <p className="leading-relaxed">この節で得た同値性は、次章で否定的な結果を述べるときの土台になります。番号の付け方やモデルを変えても、結論は変わりません。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分再帰関数、レジスタ機械、チューリング機械は、同じ部分関数の類を定める。</li>
                    <li>チャーチ＝チューリングのテーゼは、この類を直感的な計算可能性と同一視する主張である。</li>
                    <li>番号は可算個しかないので、再帰的でない関数が存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
