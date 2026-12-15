import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421i } from '../figures/Figures';

export default function ArithmetizationOfSyntax() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一階述語論理と自然数の理論の基礎では、不完全性定理を「PA は自分について語れる」という発想で証明しました。そこでは、計算できる性質は PA で表現できる、という事実の証明を概略にとどめていました。この章では、その細部を埋めていきます。</p>

            <p className="leading-relaxed">道具はすでにそろっています。前の2章で、原始再帰関数と有限列の符号化を準備しました。あとは、論理式や証明という記号の列が、その符号化で扱えることを確かめるだけです。以下、言語は算術の言語 <InlineMath math="\mathcal{L}_{\mathrm{A}} = \{ 0, S, +, \cdot \}" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号と記号列の符号化</h2>

            <p className="leading-relaxed">記号を1つずつ数にします。括弧を使わずに済むように、演算記号を先に書く前置記法にそろえます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (記号の番号とゲーデル数)">
                <p>記号 <InlineMath math="0, S, +, \cdot, =, \neg, \to, \forall" /> に番号 <InlineMath math="1, \dots, 8" /> を、変数 <InlineMath math="v_i" /> に番号 <InlineMath math="9 + i" /> を割り当てる。項は <InlineMath math="0" />、<InlineMath math="v_i" />、<InlineMath math="S t" />、<InlineMath math="+ t s" />、<InlineMath math="\cdot t s" /> の形の記号列、論理式は <InlineMath math="= t s" />、<InlineMath math="\neg \varphi" />、<InlineMath math="\to \varphi \psi" />、<InlineMath math="\forall v_i \varphi" /> の形の記号列とする。記号の番号が <InlineMath math="a_0, \dots, a_{k-1}" /> の列の<b>ゲーデル数</b>（Gödel number）を次の数とする。</p>
                <BlockMath math="\# (a_0, \dots, a_{k-1}) = \prod_{i < k} p_i^{a_i}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (等式の番号)">
                <p>文 <InlineMath math="0 = 0" /> は記号列 <InlineMath math="= 0 0" /> で、番号は <InlineMath math="5, 1, 1" /> である。ゲーデル数は <InlineMath math="2^5 \cdot 3^1 \cdot 5^1 = 480" /> となる。素因数分解から指数を読めば、元の記号列が復元できる。</p>
            </ContentBox>

            <p className="leading-relaxed">番号は正なので、長さは <InlineMath math="480" /> を割り切らない最初の素数の番目として分かります。列を連結する操作も、素因数の指数をずらして掛けるだけです。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (列の操作)">
                <p>ゲーデル数 <InlineMath math="c" /> の長さ、第 <InlineMath math="i" /> 成分、および2つの列の連結 <InlineMath math="c \ast d" /> を返す関数は原始再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さと成分は、列の符号の場合と同じく、素数の列と指数を取り出す関数で定まる。連結は次の有界な積である。</p>
                <BlockMath math="c \ast d = c \cdot \prod_{i < \mathrm{lh}(d)} p_{\mathrm{lh}(c) + i}^{\mathrm{ex}(d, i)}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連結の操作が、論理の構成とどう対応するかを見ます。</p>

            <ContentBox type="example" title="Example 3.1-2 (否定の番号)">
                <p><InlineMath math="\neg \varphi" /> のゲーデル数は、長さ1の列 <InlineMath math="(6)" /> の番号 <InlineMath math="2^6" /> と <InlineMath math="\# \varphi" /> の連結 <InlineMath math="2^6 \ast \# \varphi" /> である。同様に <InlineMath math="\to \varphi \psi" /> の番号は <InlineMath math="2^7 \ast \# \varphi \ast \# \psi" /> である。構文の操作は、番号の上の原始再帰関数になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構文の述語</h2>

            <p className="leading-relaxed">「この数は論理式の番号である」という述語を作ります。論理式は再帰的に定義されているので、値の列を順にたどる形にします。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (項と論理式の認識)">
                <p>「<InlineMath math="n" /> は項の番号である」「<InlineMath math="n" /> は論理式の番号である」は原始再帰的述語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項の場合、<InlineMath math="n" /> が項であるのは、<InlineMath math="n" /> が <InlineMath math="0" /> か変数の1記号の列であるか、ある <InlineMath math="m \lt n" /> が項で <InlineMath math="n = 2^2 \ast m" /> となるか、ある項の番号 <InlineMath math="m, k \lt n" /> で <InlineMath math="n = 2^3 \ast m \ast k" />（または <InlineMath math="2^4 \ast m \ast k" />）となるときである。部分列の番号は全体より小さいので、存在量化は有界で、特性関数はそれまでの値を使う再帰で定まる。累積帰納法により原始再帰的である。論理式も同じ形で、原子式の部分に項の述語を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">認識の手順が実際にどう進むかを、小さな番号で確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (認識の手順)">
                <p><InlineMath math="n = 2^6 \ast 480" /> が論理式かを調べるには、先頭の記号が否定であることを見て、残りの <InlineMath math="480" /> が論理式かを調べる。<InlineMath math="480" /> は先頭が等号で、残りの <InlineMath math="(1, 1)" /> が2つの項に分かれる。それぞれは定数 <InlineMath math="0" /> なので、<InlineMath math="n" /> は論理式の番号である。</p>
            </ContentBox>

            <p className="leading-relaxed">代入と自由変数も同じ方法で扱えます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (代入と公理の認識)">
                <p>項の代入 <InlineMath math="\varphi \mapsto \varphi[t / v_i]" /> を番号の上で行う関数、変数 <InlineMath math="v_i" /> が自由に現れるという述語、代入可能という述語は原始再帰的である。したがって「<InlineMath math="n" /> は論理公理の番号である」と「<InlineMath math="n" /> は PA の公理の番号である」も原始再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自由出現と代入は、論理式の形ごとに部分式の値から定まるので、累積帰納法で定義できる。量化記号の部分では、束縛されている変数かどうかで値を分ける。論理公理は、有限個の図式のどれかの形かを調べる。図式に現れる部分式や項は、全体より短い部分列なので、有界な量化で探せる。帰納法の公理図式も、<InlineMath math="\varphi" /> を同じように有界に探し、<InlineMath math="\varphi[0 / x]" /> と <InlineMath math="\varphi[S x / x]" /> を代入の関数で作って照合すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公理図式の照合は、無限個の公理を扱うために欠かせません。</p>

            <ContentBox type="example" title="Example 3.1-4 (帰納法の公理の照合)">
                <p>番号 <InlineMath math="n" /> の論理式が帰納法の公理かを調べるには、<InlineMath math="n" /> の部分列として <InlineMath math="\varphi" /> の候補を順に取り出し、公理の形を組み立て直した番号が <InlineMath math="n" /> と一致するかを比べる。候補は有限個なので、手順は必ず終わる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">証明の述語</h2>

            <p className="leading-relaxed">公理の集合が原始再帰的な理論について、証明全体を1つの数にします。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (証明述語)">
                <p>理論 <InlineMath math="T" /> の公理の番号の集合が原始再帰的であるとする。論理式の番号の列 <InlineMath math="p" /> が番号 <InlineMath math="n" /> の論理式の<b><InlineMath math="T" /> における証明の番号</b>であるとは、<InlineMath math="p" /> の各成分が論理公理、<InlineMath math="T" /> の公理、または先行する2つの成分からモーダス・ポネンスで得られる式の番号であり、最後の成分が <InlineMath math="n" /> であることをいう。この述語を <InlineMath math="\mathrm{Prf}_T(p, n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-5 (1行の証明)">
                <p>公理 <InlineMath math="\sigma" /> の番号を <InlineMath math="m" /> とすると、<InlineMath math="p = 2^m" /> は <InlineMath math="\sigma" /> の長さ1の証明の番号である。したがって <InlineMath math="\mathrm{Prf}_T(2^m, m)" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">証明述語の定義ができたので、それが計算できることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (証明述語の原始再帰性)">
                <p>公理の番号の集合が原始再帰的な理論 <InlineMath math="T" /> について、<InlineMath math="\mathrm{Prf}_T" /> は原始再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> の長さと各成分は原始再帰的に取り出せる。第 <InlineMath math="i" /> 成分の条件のうち、公理であることは前の命題と仮定により判定できる。モーダス・ポネンスは、<InlineMath math="j, k \lt i" /> で <InlineMath math="(p)_k = 2^7 \ast (p)_j \ast (p)_i" /> となるものの存在で、有界な量化である。全成分についての条件も有界な全称量化である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">図にすると、記号列から数への翻訳と、数の上の述語との対応は次のようになります。</p>

            <Figure label="Figure 3.1-1" caption={<>記号の世界の操作は、ゲーデル数の上の原始再帰的な関数と述語に翻訳される</>}>
                <Fig421i />
            </Figure>

            <p className="leading-relaxed">公理の番号が原始再帰的でなくても、並べ上げられるなら、次の工夫で取り替えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-4 (クレイグの工夫)">
                <p>公理の番号の集合が再帰的可算な理論は、同じ定理をもつ、公理の番号の集合が原始再帰的な理論で置き換えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>公理の番号が <InlineMath math="\exists s \, R(n, s)" /> で定まるとする。公理 <InlineMath math="\sigma" /> と <InlineMath math="R(\# \sigma, s)" /> をみたす <InlineMath math="s" /> に対し、<InlineMath math="\sigma" /> を <InlineMath math="s + 1" /> 個「かつ」で結んだ式を新しい公理とする。新しい公理の形から <InlineMath math="\sigma" /> と <InlineMath math="s" /> が有界な操作で読み取れるので、その集合は原始再帰的である。この式は <InlineMath math="\sigma" /> と同値なので、定理の全体は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">翻訳の形がどのようなものか、小さな段数で見てみます。</p>

            <ContentBox type="example" title="Example 3.1-6 (翻訳した公理)">
                <p>公理 <InlineMath math="\sigma" /> が段階 <InlineMath math="s = 2" /> で見つかる場合、新しい公理は <InlineMath math="\sigma \land \sigma \land \sigma" /> である。この式を見れば、同じ式が3個並んでいることから <InlineMath math="\sigma" /> と <InlineMath math="s" /> が分かり、<InlineMath math="R(\# \sigma, 2)" /> を確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">以後は、再帰的に公理化された理論といえば、公理の番号の集合が原始再帰的であるとしてかまいません。</p>

            <ContentBox type="remark" title="符号化の選び方">
                <p>記号の番号や列の符号化には多くの選び方があります。どれを選んでも、構文の操作が原始再帰的であれば、以後の議論はそのまま成り立ちます。重要なのは具体的な数ではなく、構文の操作が数の上の計算として実行できることです。</p>
            </ContentBox>

            <p className="leading-relaxed">構文の世界を数の世界に翻訳する準備が整いました。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>記号と記号列はゲーデル数で自然数に符号化でき、連結は原始再帰的である。</li>
                    <li>項、論理式、代入、論理公理、証明の関係は原始再帰的である。</li>
                    <li>再帰的可算な公理系は、原始再帰的な公理系に取り替えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
