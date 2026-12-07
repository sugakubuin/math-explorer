import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TautologiesAndEquivalence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">付値の選び方によって、論理式の真偽は一般に変わります。本節では、どの付値でも真になる論理式（トートロジー）と、どの付値でも同じ値になる論理式の組（論理的同値）を調べます。同値な式への書き換えは、証明を組み立てるときの基本の道具になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トートロジーと充足可能性</h2>
            <p className="leading-relaxed">まず、付値全体にわたる振る舞いによって論理式を分類します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (トートロジー・矛盾式・充足可能)">
                <p>論理式 <InlineMath math="\varphi" /> について、次のように定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての付値 <InlineMath math="v" /> で <InlineMath math="v(\varphi) = \mathrm{T}" /> のとき、<InlineMath math="\varphi" /> は<b>トートロジー（tautology、恒真式）</b>であるといい、<InlineMath math="\models \varphi" /> と書く。</li>
                    <li>すべての付値で偽のとき、<InlineMath math="\varphi" /> は<b>矛盾式（contradiction、恒偽式）</b>であるという。</li>
                    <li>ある付値で真のとき、<InlineMath math="\varphi" /> は<b>充足可能（satisfiable）</b>であるという。</li>
                </ul>
                <p>論理式の集合 <InlineMath math="\Gamma" /> に対し、<InlineMath math="\Gamma" /> の全要素を真にする付値が <InlineMath math="\varphi" /> も真にするとき、<InlineMath math="\varphi" /> は <InlineMath math="\Gamma" /> の<b>意味論的帰結（semantic consequence）</b>であるといい、<InlineMath math="\Gamma \models \varphi" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (基本的な分類)">
                <p><InlineMath math="p \lor \neg p" />（排中律）はトートロジー、<InlineMath math="p \land \neg p" /> は矛盾式、<InlineMath math="p \to q" /> は充足可能だがトートロジーではない。また <InlineMath math="\{p,\ p \to q\} \models q" /> である。2つの仮定を真にする付値では、<InlineMath math="q" /> も真になるからである。</p>
            </ContentBox>
            <p className="leading-relaxed">定義から、<InlineMath math="\varphi" /> がトートロジーであることと <InlineMath math="\neg\varphi" /> が矛盾式であることは同じです。意味論的帰結とトートロジーの間には、次の関係もあります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (意味論的な演繹定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi, \psi" /> に対して、次の2条件は同値である。</p>
                <BlockMath math="\Gamma \cup \{\varphi\} \models \psi" />
                <BlockMath math="\Gamma \models \varphi \to \psi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の条件が成り立つとし、<InlineMath math="v" /> が <InlineMath math="\Gamma" /> の全要素を真にするとする。<InlineMath math="v(\varphi) = \mathrm{F}" /> ならば <InlineMath math="v(\varphi \to \psi) = \mathrm{T}" /> である。<InlineMath math="v(\varphi) = \mathrm{T}" /> ならば仮定から <InlineMath math="v(\psi) = \mathrm{T}" /> であり、やはり <InlineMath math="v(\varphi \to \psi) = \mathrm{T}" /> となる。</p>
                <p>逆に第2の条件が成り立つとし、<InlineMath math="v" /> が <InlineMath math="\Gamma \cup \{\varphi\}" /> を真にするとする。<InlineMath math="v(\varphi \to \psi) = \mathrm{T}" /> かつ <InlineMath math="v(\varphi) = \mathrm{T}" /> なので、<InlineMath math="v(\psi) = \mathrm{T}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">論理的同値と同値変形</h2>
            <p className="leading-relaxed">見かけが違っても、真偽が常に一致する論理式は、論理の上では同じ内容を表します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (論理的同値)">
                <p>すべての付値 <InlineMath math="v" /> で <InlineMath math="v(\varphi) = v(\psi)" /> となるとき、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> は<b>論理的に同値（logically equivalent）</b>であるといい、<InlineMath math="\varphi \equiv \psi" /> と書く。これは <InlineMath math="\models \varphi \leftrightarrow \psi" /> と同じことである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (対偶)">
                <p><InlineMath math="p \to q" /> と <InlineMath math="\neg q \to \neg p" /> は、どちらも「<InlineMath math="p" /> が真で <InlineMath math="q" /> が偽」の行だけで偽になる。よって <InlineMath math="p \to q \equiv \neg q \to \neg p" /> である。これが対偶法の根拠である。</p>
            </ContentBox>
            <p className="leading-relaxed">次の同値は、式を書き換えるときに繰り返し使います。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (基本的な論理的同値)">
                <p>任意の論理式 <InlineMath math="\varphi, \psi, \chi" /> に対して、次が成り立つ。</p>
                <p>(1) 二重否定の法則</p>
                <BlockMath math="\neg\neg\varphi \equiv \varphi" />
                <p>(2) ド・モルガンの法則</p>
                <BlockMath math="\begin{aligned} \neg(\varphi \land \psi) &\equiv \neg\varphi \lor \neg\psi, \\ \neg(\varphi \lor \psi) &\equiv \neg\varphi \land \neg\psi \end{aligned}" />
                <p>(3) 含意の書き換え</p>
                <BlockMath math="\varphi \to \psi \equiv \neg\varphi \lor \psi" />
                <p>(4) 分配法則</p>
                <BlockMath math="\begin{aligned} \varphi \land (\psi \lor \chi) &\equiv (\varphi \land \psi) \lor (\varphi \land \chi), \\ \varphi \lor (\psi \land \chi) &\equiv (\varphi \lor \psi) \land (\varphi \lor \chi) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各式の両辺の値は、<InlineMath math="\varphi, \psi, \chi" /> の値だけで定まる。</p>
                <p>(1) 否定を2回行うと元の値に戻る。</p>
                <p>(2) 第1式の左辺が真になるのは「<InlineMath math="\varphi, \psi" /> の少なくとも一方が偽」のときであり、右辺が真になる条件と一致する。第2式の両辺が真になるのは「<InlineMath math="\varphi, \psi" /> がともに偽」のときである。</p>
                <p>(3) 両辺とも、<InlineMath math="\varphi" /> が真で <InlineMath math="\psi" /> が偽のときだけ偽になる。</p>
                <p>(4) 第1式の両辺が真になるのは、<InlineMath math="\varphi" /> が真で、かつ <InlineMath math="\psi, \chi" /> の少なくとも一方が真のときである。第2式の両辺が偽になるのは、<InlineMath math="\varphi" /> が偽で、かつ <InlineMath math="\psi, \chi" /> の少なくとも一方が偽のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同値な式は、より大きな式の一部として現れていても取り替えられます。この事実が「同値変形」を正当化します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (置換定理)">
                <p><InlineMath math="\varphi \equiv \psi" /> とする。論理式 <InlineMath math="\chi" /> の中の部分論理式 <InlineMath math="\varphi" /> のいくつかを <InlineMath math="\psi" /> に置き換えて得られる論理式を <InlineMath math="\chi'" /> とすると、次が成り立つ。</p>
                <BlockMath math="\chi \equiv \chi'" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi" /> に関する構造的帰納法による。<InlineMath math="\chi" /> 全体が置き換えられる場合は、<InlineMath math="\chi = \varphi" />、<InlineMath math="\chi' = \psi" /> なので仮定から成り立つ。そうでない場合を考える。<InlineMath math="\chi" /> が命題変数ならば <InlineMath math="\chi' = \chi" /> である。<InlineMath math="\chi = \neg\alpha" /> ならば <InlineMath math="\chi' = \neg\alpha'" /> であり、帰納法の仮定 <InlineMath math="\alpha \equiv \alpha'" /> から <InlineMath math="\chi \equiv \chi'" /> となる。<InlineMath math="\chi = (\alpha \circ \beta)" /> の場合も、<InlineMath math="\chi" /> の値は <InlineMath math="\alpha, \beta" /> の値だけで定まるので同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-3 (含意の否定)">
                <p>Proposition 1.2-2 と Theorem 1.2-1 を使うと、次のように変形できる。</p>
                <BlockMath math="\begin{aligned} \neg(p \to q) &\equiv \neg(\neg p \lor q) \\ &\equiv \neg\neg p \land \neg q \\ &\equiv p \land \neg q \end{aligned}" />
                <p>「<InlineMath math="p" /> ならば <InlineMath math="q" />」の否定は、「<InlineMath math="p" /> であって、しかも <InlineMath math="q" /> でない」である。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、真理表を先に指定して、それを実現する論理式を作ることもできます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (選言標準形)">
                <p>任意の関数 <InlineMath math="f \colon \{\mathrm{T}, \mathrm{F}\}^n \to \{\mathrm{T}, \mathrm{F}\}" />（<InlineMath math="n \geq 1" />）に対して、命題変数 <InlineMath math="p_1, \dots, p_n" /> と <InlineMath math="\neg, \land, \lor" /> だけを使う論理式 <InlineMath math="\varphi" /> で、次を満たすものが存在する。</p>
                <BlockMath math="v(\varphi) = f(v(p_1), \dots, v(p_n))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が常に <InlineMath math="\mathrm{F}" /> ならば、<InlineMath math="\varphi = p_1 \land \neg p_1" /> とすればよい。そうでないとする。<InlineMath math="f(a) = \mathrm{T}" /> となる各組 <InlineMath math="a = (a_1, \dots, a_n)" /> に対し、<InlineMath math="a_i = \mathrm{T}" /> なら <InlineMath math="\ell_i = p_i" />、<InlineMath math="a_i = \mathrm{F}" /> なら <InlineMath math="\ell_i = \neg p_i" /> とおき、<InlineMath math="C_a = \ell_1 \land \dots \land \ell_n" /> とする。<InlineMath math="v(C_a) = \mathrm{T}" /> となるのは、すべての <InlineMath math="i" /> で <InlineMath math="v(p_i) = a_i" /> のときに限る。</p>
                <p>そのような <InlineMath math="C_a" /> すべての選言を <InlineMath math="\varphi" /> とする。<InlineMath math="v(\varphi) = \mathrm{T}" /> となるのは、<InlineMath math="(v(p_1), \dots, v(p_n))" /> が <InlineMath math="f(a) = \mathrm{T}" /> となる組 <InlineMath math="a" /> の一つに一致するとき、すなわち <InlineMath math="f" /> の値が <InlineMath math="\mathrm{T}" /> のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 1.2-4 (排他的選言)">
                <p><InlineMath math="p, q" /> の一方だけが真のときに真になる関数を考える。値が真になる組は <InlineMath math="(\mathrm{T}, \mathrm{F})" /> と <InlineMath math="(\mathrm{F}, \mathrm{T})" /> なので、次の式がこれを実現する。</p>
                <BlockMath math="(p \land \neg q) \lor (\neg p \land q)" />
            </ContentBox>
            <p className="leading-relaxed">Theorem 1.2-2 と (2) の法則から、<InlineMath math="\neg" /> と <InlineMath math="\land" /> だけ、あるいは <InlineMath math="\neg" /> と <InlineMath math="\lor" /> だけでも、すべての真理関数が表せます。次節では <InlineMath math="\neg" /> と <InlineMath math="\to" /> を基本の記号に選びます。</p>

            <ContentBox type="remark" title="充足可能性の判定と計算の手間">
                <p>真理表を使えば、どんな論理式がトートロジーかは必ず有限の手順で判定できます。ただし行の数は変数の個数 <InlineMath math="n" /> に対して <InlineMath math="2^n" /> と急激に増えます。与えられた論理式が充足可能かを判定する問題は <b>SAT（充足可能性問題）</b>と呼ばれ、最初に NP 完全であることが示された問題として、計算量理論の中心に位置しています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>トートロジーはすべての付値で真になる論理式であり、<InlineMath math="\models \varphi" /> と書く。</li>
                    <li><InlineMath math="\Gamma \cup \{\varphi\} \models \psi" /> と <InlineMath math="\Gamma \models \varphi \to \psi" /> は同値である。</li>
                    <li>同値な部分論理式は自由に置き換えられる（置換定理）。</li>
                    <li>すべての真理関数は、<InlineMath math="\neg, \land, \lor" /> を使う選言標準形で表せる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
